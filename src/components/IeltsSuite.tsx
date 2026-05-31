import React, { useState } from "react";
import { Award, Trophy, Cpu, RefreshCw, Send, CheckCircle, AlertTriangle, ShieldCheck, HelpCircle, Star, PenTool, BookOpen, Volume2, Mic, ArrowRight } from "lucide-react";
import { getGroqApiKey } from "@/lib/storage";
import confetti from "canvas-confetti";

type TargetBand = "band45" | "band5565" | "band79";
type IeltsSkill = "reading" | "writing" | "speaking" | "listening";

interface EvaluationResult {
  estimatedBand: number;
  taskAchievement: { score: number; feedback: string };
  coherenceCohesion: { score: number; feedback: string };
  lexicalResource: { score: number; feedback: string; suggestions: string[] };
  grammaticalRange: { score: number; feedback: string; corrections: string[] };
  overallSaran: string;
}

interface ReadingPassage {
  title: string;
  text: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

const WRITING_PROMPTS: string[] = [
  "In many countries, secondary schools require students to study a foreign language. Do you think the advantages of this requirement outweigh the disadvantages?",
  "Some people believe that tertiary education (university) should be free for all citizens. To what extent do you agree or disagree with this statement?",
  "Governments should spend more money on public transport infrastructures rather than building new highways. Discuss both views and give your opinion.",
  "The rapid development of artificial intelligence across various sectors will lead to mass unemployment. To what extent do you agree or disagree?",
  "Some people think that international travel has a predominantly negative impact on local cultures and environments. Discuss both views and give your opinion.",
  "Many people believe that learning about historical events is a complete waste of time in our modern digital era. Do you agree or disagree?",
  "Success in life depends entirely on hard work and determination, while others believe that factors like wealth and luck play a far greater role. Discuss both views.",
  "Advertising has a powerful influence on consumer behavior, leading people to purchase things they do not actually need. To what extent do you agree or disagree?",
  "Some people argue that scientific research should be focused exclusively on solving climate change rather than space exploration. Discuss both views.",
  "Children are influenced far more by their peer groups and social media than by their parents. Do you agree or disagree with this statement?"
];

const READING_PASSAGES: ReadingPassage[] = [
  {
    title: "The Rise of Artificial Intelligence",
    text: "The term 'Artificial Intelligence' was coined in 1956 at Dartmouth College. While early projections predicted rapid computational parity with human cognitive capabilities, progress was stymied by hardware limitations and algorithmic dead ends. Over the subsequent decades, data proliferation and parallel GPU architectures transformed the landscape, converting statistical pattern analysis from a computational novelty into the foundation of global societal and commercial infrastructures.",
    question: "What primary factor historically stymied AI development immediately after 1956?",
    options: [
      "Lack of global commercial frameworks",
      "Hardware constraints and structural algorithm dead ends",
      "A massive reduction in computer scientists",
      "The failure of Dartmouth College's budget plans"
    ],
    answerIndex: 1,
    explanation: "The passage explicitly asserts: 'progress was stymied by hardware limitations and algorithmic dead ends.'"
  },
  {
    title: "The Industrial Revolution's Wake",
    text: "The Industrial Revolution, which began in Great Britain in the late 18th century, transformed agrarian societies into industrial powerhouses. The steam engine, pioneered by James Watt, revolutionized transport and factory manufacturing. However, this economic boom precipitated severe urban overcrowding and deplorable labor conditions in coal mines, prompting early social reforms.",
    question: "Who is credited with pioneering the steam engine during the Industrial Revolution?",
    options: [
      "James Watt",
      "Adam Smith",
      "George Stephenson",
      "Richard Arkwright"
    ],
    answerIndex: 0,
    explanation: "The text states: 'The steam engine, pioneered by James Watt, revolutionized transport and factory manufacturing.'"
  },
  {
    title: "The Mechanics of Photosynthesis",
    text: "Photosynthesis is the metabolic process by which green plants utilize sunlight to synthesize nutrients from carbon dioxide and water. Chlorophyll, the primary photosynthetic pigment embedded in chloroplasts, absorbs light energy. This process generates oxygen as a byproduct, which is discharged into the atmosphere, providing the essential basis for aerobic life on Earth.",
    question: "What biochemical pigment is primarily responsible for absorbing light energy in plants?",
    options: [
      "Carotenoids",
      "Chlorophyll",
      "Xanthophyll",
      "Anthocyanin"
    ],
    answerIndex: 1,
    explanation: "The text notes: 'Chlorophyll, the primary photosynthetic pigment embedded in chloroplasts, absorbs light energy.'"
  },
  {
    title: "Deep-Sea Hydrothermal Ecosystems",
    text: "Deep-sea hydrothermal vents, discovered in 1977, support unique ecosystems completely isolated from solar radiation. Chemoautotrophic bacteria utilize hydrogen sulfide discharged from geothermal fissures to synthesize organic molecules, forming the foundation of the benthic food chain. This discovery altered biology, proving life can thrive via chemosynthesis without sunlight.",
    question: "What geothermal chemical compound is utilized by bacteria to synthesize organic molecules at hydrothermal vents?",
    options: [
      "Carbon dioxide",
      "Hydrogen sulfide",
      "Sodium chloride",
      "Methane gas"
    ],
    answerIndex: 1,
    explanation: "The text explicitly states: 'Chemoautotrophic bacteria utilize hydrogen sulfide discharged from geothermal fissures to synthesize organic molecules...'"
  },
  {
    title: "The Double Helix Discovery",
    text: "The double-helix molecular structure of DNA was resolved in 1953 by James Watson and Francis Crick, utilizing critical X-ray diffraction data compiled by Rosalind Franklin. This discovery decoded the mechanism of genetic replication. The sequence of nucleotide base pairs—adenine, thymine, cytosine, and guanine—holds the hereditary blueprint for all cellular life.",
    question: "Whose X-ray diffraction data was critical in helping Watson and Crick resolve the DNA structure?",
    options: [
      "Rosalind Franklin",
      "Marie Curie",
      "Gregor Mendel",
      "Charles Darwin"
    ],
    answerIndex: 0,
    explanation: "The passage states: 'utilizing critical X-ray diffraction data compiled by Rosalind Franklin.'"
  },
  {
    title: "The Library of Alexandria",
    text: "The Library of Alexandria, founded in Egypt around 300 BC during the Ptolemaic dynasty, was the ancient world's largest intellectual repository. It attracted prestigious scholars like Eratosthenes, who calculated Earth's circumference. The tragic destruction of the library over various fires resulted in the catastrophic loss of thousands of irreplaceable scrolls, stymieing scientific progress for centuries.",
    question: "Which ancient scholar calculated the Earth's circumference while working at the Library of Alexandria?",
    options: [
      "Euclid",
      "Eratosthenes",
      "Ptolemy",
      "Aristotle"
    ],
    answerIndex: 1,
    explanation: "The text mentions: 'prestigious scholars like Eratosthenes, who calculated Earth's circumference.'"
  },
  {
    title: "Glaciers and Climate Shifting",
    text: "Glaciers currently cover approximately ten percent of Earth's total land mass, storing nearly seventy-five percent of the planet's fresh water. The rapid melting of polar ice sheets, accelerated by global greenhouse gas emissions, is a primary driver of rising sea levels. Oceanographers warn that low-lying coastal cities could face catastrophic tidal floods if global temperatures increase by another two degrees.",
    question: "What percentage of the Earth's total fresh water is currently stored in glaciers?",
    options: [
      "Ten percent",
      "Fifty percent",
      "Seventy-five percent",
      "Ninety percent"
    ],
    answerIndex: 2,
    explanation: "The passage asserts that glaciers store 'nearly seventy-five percent of the planet's fresh water.'"
  },
  {
    title: "Linguistic Determinism (Sapir-Whorf)",
    text: "Linguistic determinism, popularized as the Sapir-Whorf hypothesis, posits that the structural syntax of a language directly shapes the cognitive processes and worldview of its speakers. While radical versions of this theory are disputed, modern cognitive researchers agree that vocabulary categories subtly influence speed of color perception and spatial orientation.",
    question: "What theory suggests that language structure directly shapes a speaker's cognitive processes?",
    options: [
      "Linguistic determinism",
      "Universal grammar",
      "Behavioral syntax",
      "Semantic drift"
    ],
    answerIndex: 0,
    explanation: "The text introduces: 'Linguistic determinism, popularized as the Sapir-Whorf hypothesis, posits that the structural syntax of a language directly shapes the cognitive processes...'"
  },
  {
    title: "The Placebo Phenomenon",
    text: "The placebo effect describes the biological phenomenon where a patient experiences real medical improvements after receiving a pharmacologically inactive substance, like a sugar pill. Neuroscientists have demonstrated that expectations of recovery trigger the actual release of endorphins in the brain, proving that psychological states directly influence physical pathology.",
    question: "What chemical compound's release is triggered in the brain by expectations of recovery?",
    options: [
      "Adrenaline",
      "Endorphins",
      "Thyroxine",
      "Insulin"
    ],
    answerIndex: 1,
    explanation: "The text asserts: 'expectations of recovery trigger the actual release of endorphins in the brain...'"
  },
  {
    title: "Plate Tectonics Mechanics",
    text: "Plate tectonics explains the dynamic movement of Earth's lithospheric plates over the semi-fluid asthenosphere. Convergent boundaries, where plates collide, generate massive volcanic chains and high mountain ranges like the Himalayas. Divergent boundaries, conversely, occur where plates pull apart, creating massive oceanic rifts and generating new crustal rocks.",
    question: "What geological boundary generates mountain ranges like the Himalayas?",
    options: [
      "Divergent boundaries",
      "Transform faults",
      "Convergent boundaries",
      "Geothermal fissures"
    ],
    answerIndex: 2,
    explanation: "The text notes: 'Convergent boundaries, where plates collide, generate massive volcanic chains and high mountain ranges like the Himalayas.'"
  }
];

export default function IeltsSuite({
  hasApiKey,
  onOpenSettings
}: {
  hasApiKey: boolean;
  onOpenSettings: () => void;
}) {
  const [activeBand, setActiveBand] = useState<TargetBand>("band5565");
  const [activeSkill, setActiveSkill] = useState<IeltsSkill>("writing");

  // Selection indexes
  const [selectedPromptIndex, setSelectedPromptIndex] = useState(0);
  const [selectedReadingIndex, setSelectedReadingIndex] = useState(0);

  // Essay Grader State
  const [essayText, setEssayText] = useState("");
  const [grading, setGrading] = useState(false);
  const [gradeResult, setGradeResult] = useState<EvaluationResult | null>(null);
  const [gradeError, setGradeError] = useState("");

  // Quiz States (Reading Prep)
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const essayPrompt = WRITING_PROMPTS[selectedPromptIndex];
  const readingPassage = READING_PASSAGES[selectedReadingIndex];

  const wordCount = essayText.trim() === "" ? 0 : essayText.trim().split(/\s+/).length;

  const handleGradeEssay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!essayText.trim() || grading) return;

    if (!hasApiKey) {
      setGradeError("Groq API Key is missing. Please configure it in Credentials first.");
      onOpenSettings();
      return;
    }

    setGrading(true);
    setGradeError("");
    setGradeResult(null);

    try {
      const apiKey = getGroqApiKey();
      const systemPrompt = `You are a certified senior IELTS Writing Examiner evaluating for IELTS Academic Writing Task 2.
Evaluate the user's essay draft based on the official IELTS Writing Task 2 criteria.
Provide your response strictly as a JSON object with the following fields:
{
  "estimatedBand": 6.5,
  "taskAchievement": {
    "score": 6.5,
    "feedback": "Detailed feedback in Indonesian summarizing task response"
  },
  "coherenceCohesion": {
    "score": 6.0,
    "feedback": "Detailed feedback in Indonesian on paragraphs and linkers"
  },
  "lexicalResource": {
    "score": 7.0,
    "feedback": "Detailed feedback in Indonesian on vocabulary choices",
    "suggestions": ["Advocated -> Championed", "Important -> Crucial", "Show -> Demonstrate"]
  },
  "grammaticalRange": {
    "score": 6.5,
    "feedback": "Detailed feedback in Indonesian on structures and tenses",
    "corrections": ["Avoid double negatives on paragraph 2", "Use passive voice for academic tone"]
  },
  "overallSaran": "Summary advice and guidelines in Indonesian for next drafts"
}

Return ONLY valid JSON.`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Prompt: "${essayPrompt}"\n\nEssay Draft:\n"${essayText}"` }
          ],
          response_format: { type: "json_object" },
          temperature: 0.5,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.error?.message || `Groq HTTP Error: ${response.status}`);
      }

      const rawData = await response.json();
      const result: EvaluationResult = JSON.parse(rawData.choices[0].message.content);
      
      setGradeResult(result);
      
      // Celebrate high band
      if (result.estimatedBand >= 6.5) {
        confetti({
          particleCount: 100,
          spread: 60,
          origin: { y: 0.6 },
          colors: ["#0ea5e9", "#fbbf24", "#38bdf8"],
        });
      }
    } catch (err: unknown) {
      setGradeError(err instanceof Error ? err.message : "Failed to connect to Groq examiner.");
    } finally {
      setGrading(false);
    }
  };

  const handleResetEssay = () => {
    setEssayText("");
    setGradeResult(null);
    setGradeError("");
  };

  return (
    <div className="flex-1 p-6 md:p-10 flex flex-col gap-10 max-w-6xl mx-auto w-full">
      
      {/* Header Visual Deck */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-3xl bg-white border border-card-border shadow-sm relative overflow-hidden">
        
        {/* Snowy grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="flex-1 z-10">
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary flex items-center gap-1.5 mb-2 animate-pulse">
            <Trophy className="h-4 w-4 text-primary" /> Premium IELTS Preparation
          </span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-none mb-2">IELTS Prep Suite & AI Examiner</h2>
          <p className="text-xs text-slate-500 mt-1.5 max-w-2xl leading-relaxed">
            Kuasai ujian akademis IELTS resmi dengan koleksi materi lengkap! Pilih target band Anda dan manfaatkan AI tangguh untuk menilai, memberi skor, dan mengoreksi esai Writing Task 2 Anda secara instan.
          </p>
        </div>

        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 flex flex-col shrink-0 gap-1 z-10 text-center shadow-sm">
          <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Evaluation Engines</span>
          <span className="text-base font-extrabold text-slate-900">Llama 3.3 70B</span>
          <span className="text-[10px] text-primary font-semibold tracking-wide flex items-center justify-center gap-1 mt-0.5">
            <Cpu className="h-3 w-3" /> Certified evaluation
          </span>
        </div>

      </div>

      {/* Target Band Accordions Controller */}
      <div className="flex items-center justify-start bg-white border border-card-border p-1.5 rounded-2xl gap-1 shrink-0 w-fit shadow-xs">
        {[
          { id: "band45", name: "Band 4.0 - 5.0 Foundation" },
          { id: "band5565", name: "Band 5.5 - 6.5 Competent" },
          { id: "band79", name: "Band 7.0 - 9.0 Advanced" }
        ].map((b) => (
          <button
            key={b.id}
            onClick={() => {
              setActiveBand(b.id as TargetBand);
              setSelectedAns(null);
              setQuizSubmitted(false);
            }}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
              activeBand === b.id
                ? "bg-primary text-white shadow-md"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {b.name}
          </button>
        ))}
      </div>

      {/* Main Layout Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Skills Tabs Navigation */}
        <div className="lg:col-span-1 flex flex-col bg-white border border-card-border p-4.5 rounded-3xl gap-2 shadow-xs self-start">
          <span className="text-[9px] uppercase font-bold text-slate-400 tracking-widest px-2 mb-2">IELTS Focus Skills</span>
          
          {[
            { id: "reading", name: "Reading Practice", icon: BookOpen },
            { id: "writing", name: "Writing Essay Grader", icon: PenTool },
            { id: "speaking", name: "Speaking Cue Cards", icon: Mic },
            { id: "listening", name: "Listening Drills", icon: Volume2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSkill === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveSkill(tab.id as IeltsSkill); setGradeResult(null); }}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-xs font-bold transition-all text-left group cursor-pointer ${
                  isActive
                    ? "bg-sky-50 text-primary border-r-4 border-primary shadow-xs"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? "text-primary" : "text-slate-400 group-hover:text-primary"}`} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Center/Right Workspace (3/4 Grid) */}
        <div className="lg:col-span-3 flex flex-col gap-6">

          {/* 1. WRITING ESSAY EVALUATOR */}
          {activeSkill === "writing" && (
            <div className="flex flex-col gap-6 animate-fadeIn">
              
              <div className="bg-white border border-card-border p-6 rounded-3xl shadow-sm flex flex-col gap-4">
                <span className="text-[10px] uppercase font-bold text-primary tracking-widest flex items-center gap-1">
                  <PenTool className="h-3.5 w-3.5" /> IELTS Academic Task 2 Essay
                </span>
                
                {/* Prompt selector dropdown */}
                <div className="flex flex-col gap-1.5 bg-sky-50 border border-sky-100 rounded-2xl p-4">
                  <label className="text-[9.5px] uppercase font-extrabold text-slate-500 tracking-wider">
                    Pilih Topik Soal Esai ({selectedPromptIndex + 1} dari 10)
                  </label>
                  <select
                    value={selectedPromptIndex}
                    onChange={(e) => {
                      setSelectedPromptIndex(Number(e.target.value));
                      handleResetEssay();
                    }}
                    disabled={grading}
                    className="w-full mt-1.5 px-3.5 py-2.5 border border-slate-200 rounded-xl text-xs bg-white text-slate-850 focus:outline-none focus:border-primary/50 font-bold"
                  >
                    {WRITING_PROMPTS.map((p, idx) => (
                      <option key={idx} value={idx}>
                        Soal {idx + 1}: {p.substring(0, 75)}...
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200/40 rounded-2xl">
                  <span className="text-[9.5px] uppercase font-bold text-slate-400 tracking-wider">Prompt Question</span>
                  <p className="text-xs font-extrabold text-slate-800 leading-relaxed mt-1 select-text">
                    "{essayPrompt}"
                  </p>
                </div>

                <form onSubmit={handleGradeEssay} className="flex flex-col gap-4 mt-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-400">
                      <label>Tulis draf esai Anda di bawah ini (Disarankan minimal 250 kata):</label>
                      <span className={`${wordCount >= 250 ? "text-emerald-500 font-extrabold" : "text-amber-500"}`}>
                        {wordCount} kata
                      </span>
                    </div>

                    <textarea
                      required
                      rows={12}
                      placeholder="Mulai ketik paragraf esai akademik Anda di sini..."
                      value={essayText}
                      onChange={(e) => setEssayText(e.target.value)}
                      disabled={grading}
                      className="w-full bg-slate-50 border border-card-border focus:border-primary rounded-2xl p-4 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium leading-relaxed resize-y shadow-inner focus:bg-white disabled:opacity-50"
                    />
                  </div>

                  {gradeError && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 text-xs flex items-start gap-2 animate-fadeIn">
                      <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold">Evaluasi Gagal</p>
                        <p className="text-[10px] text-rose-500 font-semibold">{gradeError}</p>
                      </div>
                    </div>
                  )}

                  {grading ? (
                    <div className="py-8 flex flex-col items-center justify-center gap-3 bg-slate-50 border border-card-border rounded-2xl">
                      <RefreshCw className="h-8 w-8 text-primary animate-spin" />
                      <div className="text-center">
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">IELTS AI Examiner sedang menilai esai Anda...</h4>
                        <p className="text-[10px] text-slate-500 mt-1">Menganalisis kekayaan kosakata, ketepatan tata bahasa, dan keruntutan argumen.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={handleResetEssay}
                        className="px-4.5 py-3 rounded-xl border border-card-border hover:bg-slate-50 text-slate-600 text-xs font-bold cursor-pointer transition-all"
                      >
                        Reset Teks
                      </button>

                      <button
                        type="submit"
                        disabled={wordCount === 0}
                        className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold tracking-wider uppercase transition-all shadow-md shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:hover:bg-primary disabled:shadow-none"
                      >
                        <Send className="h-4 w-4" />
                        <span>Kirim ke AI Grader (Groq)</span>
                      </button>
                    </div>
                  )}
                </form>
              </div>

              {/* Assessment Evaluation Results */}
              {gradeResult && (
                <div className="bg-white border border-card-border p-6 rounded-3xl shadow-sm flex flex-col gap-6 animate-fadeIn">
                  
                  {/* Band score header */}
                  <div className="flex items-center justify-between border-b border-card-border/50 pb-4 flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shadow-inner">
                        <Award className="h-5.5 w-5.5 text-amber-500" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-slate-900 text-sm">Penilaian Akademik Selesai</h3>
                        <p className="text-[10px] text-slate-500">Esai Task 2 telah berhasil dievaluasi berdasarkan kriteria resmi IELTS</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-gradient-to-tr from-amber-500/20 to-amber-500/5 border border-amber-500/35 px-4.5 py-2 rounded-2xl shadow-sm shrink-0 font-black">
                      <span className="text-[10px] text-amber-600 uppercase tracking-widest">Estimated Band</span>
                      <span className="text-xl text-amber-600 font-black">{gradeResult.estimatedBand.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Criteria Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { title: "Task Achievement (Pencapaian Topik)", data: gradeResult.taskAchievement },
                      { title: "Coherence & Cohesion (Keruntutan Paragraf)", data: gradeResult.coherenceCohesion },
                      { title: "Lexical Resource (Kekayaan Kosakata)", data: gradeResult.lexicalResource },
                      { title: "Grammatical Accuracy (Ketepatan Tata Bahasa)", data: gradeResult.grammaticalRange },
                    ].map((crit) => (
                      <div key={crit.title} className="p-4.5 rounded-2xl bg-slate-50 border border-card-border flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10.5px] font-bold text-slate-800 tracking-tight">{crit.title}</span>
                          <span className="text-xs bg-primary/10 border border-primary/20 text-primary px-2 py-0.5 rounded font-black font-mono">
                            Band {crit.data.score.toFixed(1)}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-1 leading-relaxed font-semibold">{crit.data.feedback}</p>
                      </div>
                    ))}
                  </div>

                  {/* Advanced Vocabulary Suggestions */}
                  {gradeResult.lexicalResource.suggestions.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Advanced Academic Vocabulary Suggestions</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {gradeResult.lexicalResource.suggestions.map((s, idx) => (
                          <div key={idx} className="p-3 rounded-xl bg-sky-50 border border-sky-100 text-xs text-primary font-bold text-center shadow-inner">
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Grammar Corrections */}
                  {gradeResult.grammaticalRange.corrections.length > 0 && (
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Specific Grammatical Improvements</span>
                      <div className="flex flex-col gap-2">
                        {gradeResult.grammaticalRange.corrections.map((c, idx) => (
                          <div key={idx} className="flex items-center gap-2.5 px-4.5 py-3 rounded-xl bg-slate-50 border border-card-border text-xs text-slate-600 font-semibold">
                            <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                            <span>{c}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Overall Saran */}
                  <div className="p-4.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl flex items-start gap-3">
                    <ShieldCheck className="h-5.5 w-5.5 text-emerald-500 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-black">Examiner's General Roadmap (Saran Keseluruhan)</p>
                      <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed font-medium">{gradeResult.overallSaran}</p>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* 2. READING PRACTICE */}
          {activeSkill === "reading" && (
            <div className="bg-white border border-card-border p-6 rounded-3xl shadow-sm flex flex-col gap-4.5 animate-fadeIn">
              <span className="text-[10px] uppercase font-bold text-primary tracking-widest flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" /> IELTS Academic Reading Prep
              </span>

              {/* Reading Passage Selector */}
              <div className="flex flex-col gap-1.5 bg-slate-50 p-4 border border-card-border rounded-2xl">
                <label className="text-[9.5px] uppercase font-extrabold text-slate-400 tracking-wider">
                  Pilih Bacaan & Latihan Soal ({selectedReadingIndex + 1} dari 10)
                </label>
                <select
                  value={selectedReadingIndex}
                  onChange={(e) => {
                    setSelectedReadingIndex(Number(e.target.value));
                    setSelectedAns(null);
                    setQuizSubmitted(false);
                  }}
                  className="w-full mt-1.5 px-3 py-2 border border-slate-200 rounded-xl text-xs bg-white text-slate-800 focus:outline-none focus:border-primary/50 font-bold"
                >
                  {READING_PASSAGES.map((p, idx) => (
                    <option key={idx} value={idx}>
                      Materi {idx + 1}: {p.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reading Passage Content */}
              <div className="p-5 bg-slate-50 border border-card-border rounded-2xl font-serif text-slate-700 text-sm md:text-base leading-relaxed antialiased shadow-inner">
                <h4 className="font-sans font-black text-slate-900 text-sm mb-3 underline decoration-primary/45">{readingPassage.title}</h4>
                {readingPassage.text}
              </div>

              {/* Comprehension Quiz section */}
              <div className="flex flex-col gap-3 mt-4 border-t border-slate-200/40 pt-5">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Comprehension Question</span>
                <p className="text-xs font-extrabold text-slate-800">{readingPassage.question}</p>
                
                <div className="flex flex-col gap-2 mt-2">
                  {readingPassage.options.map((opt, idx) => {
                    const isSelected = selectedAns === idx;
                    let style = "border-card-border hover:border-primary/20 bg-slate-50 text-slate-600";
                    if (isSelected) {
                      style = "border-primary bg-sky-50 text-primary font-bold shadow-inner ring-1 ring-primary";
                    }
                    if (quizSubmitted) {
                      if (idx === readingPassage.answerIndex) {
                        style = "border-emerald-500/80 bg-emerald-50 text-emerald-600 font-bold";
                      } else if (isSelected) {
                        style = "border-rose-500/80 bg-rose-50 text-rose-600";
                      }
                    }

                    return (
                      <button
                        key={opt}
                        onClick={() => !quizSubmitted && setSelectedAns(idx)}
                        disabled={quizSubmitted}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer disabled:cursor-not-allowed ${style}`}
                      >
                        <span>{opt}</span>
                        <span className={`h-4 w-4 rounded-full border text-[9px] flex items-center justify-center font-black ${
                          isSelected ? "bg-primary border-primary text-white" : "border-slate-300 text-slate-400"
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Success check */}
              {quizSubmitted && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl flex items-start gap-2.5 text-xs animate-fadeIn mt-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-bold">
                      {selectedAns === readingPassage.answerIndex ? "Jawaban Anda Benar!" : "Belum Tepat!"}
                    </p>
                    <p className="text-[10px] text-slate-655 mt-1 leading-relaxed font-semibold">
                      💡 <strong>Pembahasan:</strong> {readingPassage.explanation}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-end border-t border-slate-200/40 pt-4.5 mt-2">
                {!quizSubmitted ? (
                  <button
                    onClick={() => {
                      if (selectedAns === null) return;
                      setQuizSubmitted(true);
                      if (selectedAns === readingPassage.answerIndex) {
                        confetti({ particleCount: 50, spread: 40 });
                      }
                    }}
                    disabled={selectedAns === null}
                    className="px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-md shadow-primary/10 disabled:opacity-40 cursor-pointer"
                  >
                    Kirim Jawaban
                  </button>
                ) : (
                  <button
                    onClick={() => { setSelectedAns(null); setQuizSubmitted(false); }}
                    className="px-4.5 py-3 rounded-xl border border-card-border hover:bg-slate-50 text-slate-600 text-xs font-bold cursor-pointer"
                  >
                    Reset Latihan
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 3. SPEAKING PRACTICE */}
          {activeSkill === "speaking" && (
            <div className="bg-white border border-card-border p-6 rounded-3xl shadow-sm flex flex-col gap-4.5 animate-fadeIn">
              <span className="text-[10px] uppercase font-bold text-primary tracking-widest flex items-center gap-1.5">
                <Mic className="h-3.5 w-3.5" /> IELTS Speaking Cue Card
              </span>

              <div className="p-5 bg-sky-50 border border-sky-100 rounded-2xl shadow-inner">
                <span className="text-[9.5px] uppercase font-bold text-slate-500 tracking-wider">Speaking Part 2 Topic</span>
                <h4 className="font-black text-slate-800 text-sm mt-1">Describe a person who has had a major influence on your life.</h4>
                <ul className="list-disc list-inside text-xs text-slate-500 mt-3.5 flex flex-col gap-1.5 font-semibold">
                  <li>Who this person is</li>
                  <li>How you first met them</li>
                  <li>What attributes make them highly influential</li>
                  <li>And explain how your outlook shifted because of them</li>
                </ul>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed font-semibold italic mt-2 text-center">
                💡 Speak aloud for 2 minutes to practice your fluency and vocabulary depth. Our Speech recognition operates on the obrolan AI dashboard.
              </p>
            </div>
          )}

          {/* 4. LISTENING DRILLS */}
          {activeSkill === "listening" && (
            <div className="bg-white border border-card-border p-6 rounded-3xl shadow-sm flex flex-col gap-4 animate-fadeIn">
              <span className="text-[10px] uppercase font-bold text-primary tracking-widest flex items-center gap-1.5">
                <Volume2 className="h-3.5 w-3.5" /> IELTS Listening Dialogue
              </span>

              <div className="flex flex-col items-center justify-center py-10 gap-3">
                <div className="h-12 w-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center shadow-sm">
                  <Volume2 className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Drill Audio Available</h4>
                <p className="text-xs text-slate-500 font-medium max-w-[280px] text-center leading-relaxed">
                  Audio playbacks require custom synthesized datasets. Drills compile and stream within active target bands.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
