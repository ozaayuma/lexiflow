import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Plus, Trash2, Edit3, Send, Mic, MicOff, Volume2, Sparkles, AlertCircle, CheckCircle, RefreshCw, Loader, ShieldAlert } from "lucide-react";
import { ChatSession, ChatMessage, GrammarCorrection } from "@/types";
import { getChatSessions, saveChatSession, deleteChatSession, createChatSession, addMessageToSession } from "@/lib/storage";
import { getRoleplayResponse, analyzeUserGrammar } from "@/lib/groq";

interface RoleplaySuiteProps {
  hasApiKey: boolean;
  onOpenSettings: () => void;
}

const PRESET_SCENARIOS = [
  { title: "Google Job Interview", context: "You are the head interviewer at Google. You are hiring for a Senior Frontend Engineer role. Start by welcoming the candidate, and asking them to introduce themselves." },
  { title: "Ordering Coffee in London", context: "You are a busy barista at a premium coffee shop in Soho, London. Ask the customer what they would like to order, and be slightly direct but polite." },
  { title: "Hotel Check-in in NYC", context: "You are the receptionist at a luxury hotel in Manhattan, New York. Welcome the guest, ask for their booking details, and guide them through checking in." }
];

export default function RoleplaySuite({ hasApiKey, onOpenSettings }: RoleplaySuiteProps) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>("");
  const [inputMessage, setInputMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [sending, setSending] = useState(false);
  const [checkingCorrection, setCheckingCorrection] = useState(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  
  // Correction pane state for selected user message
  const [selectedCorrection, setSelectedCorrection] = useState<GrammarCorrection | null>(null);
  const [activeCorrectionMessageId, setActiveCorrectionMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const loaded = getChatSessions();
    setSessions(loaded);
    if (loaded.length > 0) {
      setActiveSessionId(loaded[0].id);
    }
  }, []);

  const activeSession = sessions.find((s) => s.id === activeSessionId);

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeSession?.messages, sending]);

  // Track the most recent user correction automatically on active message change
  useEffect(() => {
    if (activeSession && activeSession.messages.length > 0) {
      const userMsgs = activeSession.messages.filter((m) => m.role === "user");
      if (userMsgs.length > 0) {
        const lastUserMsg = userMsgs[userMsgs.length - 1];
        if (lastUserMsg.correction) {
          setSelectedCorrection(lastUserMsg.correction);
          setActiveCorrectionMessageId(lastUserMsg.id);
        }
      } else {
        setSelectedCorrection(null);
        setActiveCorrectionMessageId(null);
      }
    } else {
      setSelectedCorrection(null);
      setActiveCorrectionMessageId(null);
    }
  }, [activeSessionId, activeSession?.messages.length]);

  // Speech Recognition Setup
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = "en-US";

        rec.onstart = () => setIsRecording(true);
        rec.onend = () => setIsRecording(false);
        rec.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputMessage((prev) => (prev + " " + transcript).trim());
        };
        rec.onerror = (event: any) => {
          console.warn("Speech Recognition Warning:", event.error);
          setIsRecording(false);
          if (event.error === "network") {
            setSpeechError("Speech network offline. Please type directly or check connections.");
          } else if (event.error === "not-allowed") {
            setSpeechError("Microphone permission denied. Enable microphone access in browser.");
          } else {
            setSpeechError(`Speech error: ${event.error}`);
          }
          // Clear error after 5s
          setTimeout(() => setSpeechError(null), 5000);
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please use Google Chrome or Safari.");
      return;
    }

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const speakText = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCreateSession = (title: string, context?: string) => {
    const newSess = createChatSession(title, context);
    setSessions(getChatSessions());
    setActiveSessionId(newSess.id);

    // If context is set, trigger initial AI greeting
    if (context) {
      triggerAiInitialGreeting(newSess.id, context);
    }
  };

  const triggerAiInitialGreeting = async (sessionId: string, context: string) => {
    if (!hasApiKey) return;
    setSending(true);
    try {
      const greeting = await getRoleplayResponse([], context);
      const updated = addMessageToSession(sessionId, {
        role: "assistant",
        content: greeting,
      });
      if (updated) {
        setSessions(getChatSessions());
        // Speak initial greeting automatically
        speakText(greeting);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = deleteChatSession(id);
    setSessions(updated);
    if (activeSessionId === id && updated.length > 0) {
      setActiveSessionId(updated[0].id);
    } else if (updated.length === 0) {
      setActiveSessionId("");
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !activeSessionId || sending) return;

    if (!hasApiKey) {
      alert("Please configure your Groq API Key first.");
      onOpenSettings();
      return;
    }

    const userText = inputMessage.trim();
    setInputMessage("");
    setSending(true);
    setCheckingCorrection(true);

    try {
      // 1. Save user message locally (temp metadata)
      const userMessageId = Math.random().toString(36).substring(2, 9);
      
      // 2. Perform background grammar correction and translation
      const correction = await analyzeUserGrammar(userText, activeSession?.roleplayContext);

      const userMsg: ChatMessage = {
        id: userMessageId,
        role: "user",
        content: userText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        correction,
      };

      // 3. Add user message with correction to state
      const nextSession = sessions.find((s) => s.id === activeSessionId);
      if (nextSession) {
        nextSession.messages.push(userMsg);
        nextSession.lastActivity = new Date().toISOString();
        saveChatSession(nextSession);
        setSessions(getChatSessions());
        
        // Auto set active correction window to this new message
        setSelectedCorrection(correction);
        setActiveCorrectionMessageId(userMessageId);
      }

      setCheckingCorrection(false);

      // 4. Generate AI Character reply
      if (nextSession) {
        const aiReply = await getRoleplayResponse(nextSession.messages, nextSession.roleplayContext || "");
        
        const updated = addMessageToSession(activeSessionId, {
          role: "assistant",
          content: aiReply,
        });

        if (updated) {
          setSessions(getChatSessions());
          // Read AI response
          speakText(aiReply);
        }
      }

    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Chat failed. Please check your network and API key.");
    } finally {
      setSending(false);
      setCheckingCorrection(false);
    }
  };

  const handleSelectCorrectionMessage = (message: ChatMessage) => {
    if (message.role === "user" && message.correction) {
      setSelectedCorrection(message.correction);
      setActiveCorrectionMessageId(message.id);
    }
  };

  return (
    <div className="flex-1 flex h-screen overflow-hidden">
      
      {/* Session Navigation Column */}
      <aside className="w-80 border-r border-card-border bg-white flex flex-col shrink-0">
        
        {/* Preset header */}
        <div className="p-4 border-b border-card-border/50 flex flex-col gap-4">
          <button
            onClick={() => handleCreateSession(`General Chat ${sessions.length + 1}`)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-card-border hover:border-primary text-slate-600 hover:text-primary transition-all text-xs font-bold cursor-pointer"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Create Open Chat</span>
          </button>
 
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            Premium AI Roleplay presets
          </span>
 
          <div className="flex flex-col gap-2">
            {PRESET_SCENARIOS.map((sc) => (
              <button
                key={sc.title}
                onClick={() => handleCreateSession(sc.title, sc.context)}
                className="w-full text-left px-4 py-3 rounded-xl border border-card-border/60 bg-slate-50 hover:bg-slate-100/60 hover:border-primary/20 text-xs font-semibold flex items-center justify-between group transition-all cursor-pointer shadow-xs"
              >
                <div className="flex flex-col">
                  <span className="text-slate-700 group-hover:text-primary">{sc.title}</span>
                  <span className="text-[9px] text-slate-400 font-medium">Roleplay scenario</span>
                </div>
                <Sparkles className="h-3.5 w-3.5 text-slate-400 group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* Sessions list */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">
            Recent Conversation Deck ({sessions.length})
          </span>
 
          {sessions.length === 0 ? (
            <div className="text-center py-8 text-[11px] text-slate-500 font-medium">
              No chat logs found. Launch a preset above to begin!
            </div>
          ) : (
            sessions.map((s) => {
              const isActive = s.id === activeSessionId;
              const hasContext = !!s.roleplayContext;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSessionId(s.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border flex items-center justify-between gap-3 group/sess transition-all cursor-pointer ${
                    isActive
                      ? "border-primary/45 bg-primary/10 text-primary-hover"
                      : "border-transparent text-slate-550 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <MessageSquare className={`h-4.5 w-4.5 shrink-0 ${isActive ? "text-primary" : "text-slate-450"}`} />
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold truncate tracking-tight">{s.title}</span>
                      <span className="text-[9px] text-slate-400 truncate font-semibold">
                        {hasContext ? "Roleplay Mode" : "Casual Chat"}
                      </span>
                    </div>
                  </div>
 
                  <button
                    onClick={(e) => handleDeleteSession(s.id, e)}
                    className="text-slate-450 hover:text-rose-500 p-1 rounded-md hover:bg-slate-100 transition-all opacity-0 group-hover/sess:opacity-100 cursor-pointer shrink-0"
                    title="Delete Chat"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Main Conversation Panel */}
      <section className="flex-1 flex flex-col justify-between bg-slate-50/30">
        
        {/* Active conversation Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-card-border bg-white">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-slate-800 tracking-tight">
              {activeSession ? activeSession.title : "LexiFlow Chat Partner"}
            </span>
            {activeSession?.roleplayContext && (
              <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                Active Scenario
              </span>
            )}
          </div>

          {!hasApiKey && (
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/20 bg-amber-500/10 text-amber-500 font-bold text-[10px] uppercase tracking-wide cursor-pointer transition-all hover:bg-amber-500/20"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Configure API Key</span>
            </button>
          )}
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 scroll-smooth">
          {(!activeSession || activeSession.messages.length === 0) ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 max-w-sm mx-auto animate-fadeIn">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-sm">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800 tracking-tight">Begin English Speaking Session</h4>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Type a response or click the microphone to practice speaking. Our advanced Groq models will correct your pronunciation and grammar in real-time!
                </p>
              </div>
            </div>
          ) : (
            activeSession.messages.map((m) => {
              const isUser = m.role === "user";
              const isSelected = activeCorrectionMessageId === m.id;
              
              return (
                <div
                  key={m.id}
                  onClick={() => handleSelectCorrectionMessage(m)}
                  className={`flex flex-col gap-1.5 max-w-[80%] ${
                    isUser ? "ml-auto items-end cursor-pointer" : "mr-auto items-start"
                  }`}
                >
                  {/* Timestamp & identity */}
                  <span className="text-[9px] text-slate-400 font-semibold tracking-wide px-1">
                    {isUser ? "You" : "AI Partner"} • {m.timestamp}
                  </span>
 
                  {/* Message Bubble */}
                  <div className={`p-4 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm transition-all border relative group/msg ${
                    isUser
                      ? isSelected
                        ? "bg-primary border-primary shadow-md text-white scale-[1.01]"
                        : "bg-white border-card-border/80 hover:border-primary/30 text-slate-800"
                      : "bg-slate-100/60 border-card-border text-slate-700"
                  }`}>
                    {m.content}
 
                    {/* Audio read-back for AI */}
                    {!isUser && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(m.content);
                        }}
                        className="absolute -right-10 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white border border-card-border hover:border-primary text-slate-500 hover:text-primary transition-all cursor-pointer opacity-0 group-hover/msg:opacity-100 shadow-sm"
                        title="Read out loud"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
 
                  {/* Little grammar feedback trigger indicator */}
                  {isUser && m.correction?.hasError && (
                    <span className="text-[10px] text-rose-600 font-bold flex items-center gap-1.5 mt-1 px-1">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      <span>Correction generated</span>
                    </span>
                  )}
                </div>
              );
            })
          )}
          
          {sending && (
            <div className="mr-auto items-start flex flex-col gap-1.5 max-w-[80%]">
              <span className="text-[9px] text-slate-400 font-semibold tracking-wide px-1">AI Partner is drafting...</span>
              <div className="p-4 rounded-2xl bg-slate-100/80 border border-card-border text-slate-600 text-xs flex items-center gap-2 shadow-xs">
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-primary" />
                <span>Streaming response...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="relative flex flex-col w-full">
          {speechError && (
            <div className="absolute bottom-full left-4 mb-3 px-4 py-2.5 bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold rounded-xl flex items-center gap-2 animate-fadeIn shadow-md z-20">
              <AlertCircle className="h-4.5 w-4.5 shrink-0 text-rose-500" />
              <span>{speechError}</span>
            </div>
          )}
          
          <form onSubmit={handleSendMessage} className="p-4 border-t border-card-border bg-white flex items-center gap-3 w-full">
          <button
            type="button"
            onClick={toggleRecording}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer shrink-0 shadow-sm ${
              isRecording
                ? "bg-rose-500 border-rose-600 text-white animate-pulse"
                : "border-card-border bg-slate-50 text-slate-500 hover:text-primary hover:border-primary/40"
            }`}
            title={isRecording ? "Stop recording speech" : "Start speaking (Speech-to-Text)"}
          >
            {isRecording ? <MicOff className="h-4.5 w-4.5" /> : <Mic className="h-4.5 w-4.5" />}
          </button>
 
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={sending || !activeSessionId}
            placeholder={activeSessionId ? "Reply in fluent English..." : "Create or choose a chat session first..."}
            className="flex-1 bg-slate-50 border border-card-border focus:border-primary rounded-xl px-4 py-3.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium disabled:opacity-40"
          />
 
          <button
            type="submit"
            disabled={!inputMessage.trim() || sending || !activeSessionId}
            className="p-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white transition-all shadow-md shadow-primary/10 disabled:opacity-30 cursor-pointer shrink-0"
          >
            <Send className="h-4.5 w-4.5" />
          </button>
        </form>
      </div>
 
      </section>
 
      {/* Right Column: AI Live Grammar Correct & Translate Assistant */}
      <section className="w-80 border-l border-card-border bg-white p-4 md:p-6 overflow-y-auto shrink-0 flex flex-col gap-6">
        <div className="flex items-center gap-2 pb-4 border-b border-card-border/50">
          <div className="h-8 w-8 rounded-lg bg-primary/15 flex items-center justify-center border border-primary/20">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <h3 className="font-extrabold text-slate-800 text-sm tracking-tight">Grammar & Translation</h3>
        </div>
 
        {checkingCorrection ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
            <Loader className="h-8 w-8 text-primary animate-spin" />
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Analyzing Sentence structure...</p>
          </div>
        ) : selectedCorrection ? (
          <div className="flex flex-col gap-5 animate-fadeIn">
            
            {/* Status Indicator */}
            {selectedCorrection.hasError ? (
              <div className="rounded-xl p-3.5 bg-rose-50 border border-rose-200/60 flex items-start gap-2.5 text-rose-600 shadow-xs">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-black">Grammatical Issues Spotted</p>
                  <p className="text-[10px] text-rose-600 mt-0.5 font-medium">Tips have been rendered below.</p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl p-3.5 bg-emerald-50 border border-emerald-200/60 flex items-start gap-2.5 text-emerald-600 shadow-xs">
                <CheckCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <p className="font-black">Flawless Sentence Structure!</p>
                  <p className="text-[10px] text-emerald-600 mt-0.5 font-medium">Keep speaking in this pattern.</p>
                </div>
              </div>
            )}
 
            {/* Original vs Corrected Card */}
            <div className="rounded-2xl p-4.5 bg-slate-50 border border-card-border shadow-sm flex flex-col gap-4">
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Your Draft</span>
                <p className="text-xs font-semibold text-slate-700 mt-1 select-all">"{selectedCorrection.original}"</p>
              </div>
 
              {selectedCorrection.hasError && (
                <div className="border-t border-card-border/40 pt-3">
                  <span className="text-[9px] uppercase font-bold text-primary tracking-wider">Better Way to Phrase it</span>
                  <p className="text-xs font-black text-slate-900 mt-1 select-all">"{selectedCorrection.corrected}"</p>
                </div>
              )}
            </div>
 
            {/* Explanations Card */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider px-1">Concept Explanation</span>
              <div className="rounded-2xl p-4.5 bg-slate-50 border border-card-border text-xs text-slate-600 leading-relaxed font-medium shadow-xs">
                {selectedCorrection.explanation}
              </div>
            </div>
 
            {/* Translation Card */}
            <div className="flex flex-col gap-1.5">
              <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider px-1">Indonesian Translation</span>
              <div className="rounded-2xl p-4.5 bg-slate-50 border border-card-border text-xs text-slate-550 font-semibold italic">
                "{selectedCorrection.translation}"
              </div>
            </div>
 
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 max-w-[200px] mx-auto">
            <span className="text-[10px] text-slate-555 font-semibold leading-relaxed">
              Select any of your sent user messages to inspect its specific grammatical corrections and explanations.
            </span>
          </div>
        )}
 
      </section>

    </div>
  );
}
