import React, { useState } from "react";
import { X, Key, ShieldCheck, AlertCircle, RefreshCw } from "lucide-react";
import { getGroqApiKey, saveGroqApiKey, deleteGroqApiKey } from "@/lib/storage";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onKeySaved: () => void;
}

export default function SettingsModal({ isOpen, onClose, onKeySaved }: SettingsModalProps) {
  const [apiKey, setApiKey] = useState(() => getGroqApiKey());
  const [testing, setTesting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    saveGroqApiKey(apiKey.trim());
    onKeySaved();
    onClose();
  };

  const handleClear = () => {
    deleteGroqApiKey();
    setApiKey("");
    setStatus("idle");
    onKeySaved();
  };

  const testConnection = async () => {
    if (!apiKey.trim()) {
      setStatus("error");
      setErrorMessage("Please enter an API Key first.");
      return;
    }

    setTesting(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      // Connect directly to Groq's superfast API
      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey.trim()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant", // fast lightweight model for quick ping
          messages: [{ role: "user", content: "Ping" }],
          max_tokens: 5,
        }),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        const errorData = await response.json().catch(() => ({}));
        setStatus("error");
        setErrorMessage(errorData?.error?.message || `HTTP error! Status: ${response.status}`);
      }
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to connect. Please check internet connection.");
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/30 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg rounded-3xl bg-white border border-card-border shadow-2xl p-6 md:p-8 flex flex-col gap-6 overflow-hidden z-10 glass-panel">
        
        {/* Glow effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-primary/10 blur-3xl" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-card-border/50 pb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
              <Key className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800 tracking-tight">Groq API Configurations</h2>
              <p className="text-xs text-slate-500">Enter your credentials to unlock premium AI models</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-550 hover:text-slate-800 hover:bg-slate-100 p-2 rounded-xl transition-all cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-slate-700">Groq API Key</label>
            <div className="relative">
              <input
                type="password"
                placeholder="gsk_..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full bg-slate-50 border border-card-border focus:border-primary rounded-xl px-4 py-3.5 text-sm text-slate-850 placeholder-slate-400 focus:outline-none transition-all pr-10 font-mono shadow-inner"
              />
              <Key className="absolute right-3.5 top-3.5 h-4.5 w-4.5 text-slate-400" />
            </div>
          </div>

          <p className="text-[11px] text-slate-555 leading-relaxed">
            Your key is <strong>stored locally</strong> on your browser using `localStorage`. It is never uploaded to any external server other than Groq's official developer API.
          </p>

          {/* Test Status Alerts */}
          {status === "success" && (
            <div className="bg-emerald-50 border border-emerald-200/60 text-emerald-600 rounded-xl p-3.5 flex items-start gap-2.5 text-xs animate-fadeIn shadow-2xs">
              <ShieldCheck className="h-4.5 w-4.5 mt-0.5 shrink-0" />
              <div>
                <p className="font-bold">Connection Successful!</p>
                <p className="text-[10px] text-emerald-600 font-medium">Groq API accepted this token successfully.</p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="bg-rose-50 border border-rose-200/60 text-rose-600 rounded-xl p-3.5 flex items-start gap-2.5 text-xs animate-fadeIn shadow-2xs">
              <AlertCircle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
              <div>
                <p className="font-bold">Connection Failed</p>
                <p className="text-[10px] text-rose-600 font-medium">{errorMessage}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-card-border/50 pt-4 gap-3 mt-2">
          <button
            onClick={handleClear}
            disabled={!apiKey}
            className="px-4 py-2.5 rounded-xl border border-rose-500/20 hover:bg-rose-500/10 text-rose-500 text-xs font-semibold cursor-pointer disabled:opacity-40 disabled:hover:bg-transparent transition-all"
          >
            Clear Key
          </button>
          
          <div className="flex items-center gap-3">
            <button
              onClick={testConnection}
              disabled={testing}
              className="px-4 py-2.5 rounded-xl border border-card-border hover:bg-slate-100 text-slate-655 text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all disabled:opacity-40"
            >
              {testing ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                "Test Connection"
              )}
            </button>

            <button
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-md shadow-primary/10 cursor-pointer transition-all"
            >
              Save Details
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
