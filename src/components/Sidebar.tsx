import React from "react";
import { BookOpen, MessageSquare, BookMarked, Settings, Flame, Zap, GraduationCap, Trophy, Sparkles, Quote } from "lucide-react";
import { CEFRLevel } from "@/types";

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  xp: number;
  streak: number;
  activeLevel: CEFRLevel;
  onOpenSettings: () => void;
  hasApiKey: boolean;
}

export default function Sidebar({
  currentView,
  onViewChange,
  xp,
  streak,
  activeLevel,
  onOpenSettings,
  hasApiKey,
}: SidebarProps) {
  const menuItems = [
    { id: "syllabus", name: "Syllabus Deck", icon: BookOpen },
    { id: "chat", name: "AI Roleplay Suite", icon: MessageSquare },
    { id: "vocab", name: "Vocabulary Book", icon: BookMarked },
    { id: "guide", name: "Mastery Guide", icon: GraduationCap },
    { id: "ielts", name: "IELTS Prep Deck", icon: Trophy },
    { id: "slang", name: "Slang Hub", icon: Sparkles },
    { id: "idioms", name: "Idiom Express", icon: Quote },
  ];

  return (
    <aside className="w-80 border-r border-card-border bg-white flex flex-col h-screen sticky top-0 shrink-0 z-30 shadow-sm">
      {/* Brand Header */}
      <div className="h-20 flex items-center px-6 border-b border-card-border/50 select-none">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-primary to-primary-hover flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-extrabold text-xl tracking-tighter">LF</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
              LexiFlow
              <span className="text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                Premium
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wide">CEFR Mastery Dashboard</p>
          </div>
        </div>
      </div>

      {/* Stats Display Panel */}
      <div className="p-4 mx-4 mt-6 rounded-2xl bg-slate-50 border border-card-border/60 flex flex-col gap-3.5 shadow-sm">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>Active Level:</span>
          <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-black">
            {activeLevel}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* XP Card */}
          <div className="bg-white rounded-xl p-3 border border-card-border/40 flex flex-col gap-1 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
              <Zap className="h-3.5 w-3.5 text-primary fill-primary/10" />
              <span>Total XP</span>
            </div>
            <span className="text-base font-black text-slate-800 tracking-tight">{xp}</span>
          </div>

          {/* Streak Card */}
          <div className="bg-white rounded-xl p-3 border border-card-border/40 flex flex-col gap-1 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
              <Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500/10" />
              <span>Daily Streak</span>
            </div>
            <span className="text-base font-black text-slate-800 tracking-tight">{streak}d</span>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-4 flex flex-col gap-1.5 overflow-y-auto min-h-0">
        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest px-3 mb-1 shrink-0">
          Core Operations
        </span>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 group cursor-pointer border border-transparent ${
                isActive
                  ? "bg-primary text-white shadow-md shadow-primary/15"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              <Icon
                className={`h-4.5 w-4.5 transition-transform duration- group-hover:scale-110 ${
                  isActive ? "text-white" : "text-slate-400 group-hover:text-primary"
                }`}
              />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer / API Settings Panel */}
      <div className="p-4 border-t border-card-border bg-slate-50/50">
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border border-card-border bg-white hover:bg-slate-50 hover:border-primary/30 text-slate-600 hover:text-slate-800 transition-all duration-300 font-bold text-xs group cursor-pointer shadow-sm"
        >
          <div className="flex items-center gap-2.5">
            <Settings className="h-4 w-4 text-slate-400 group-hover:text-primary group-hover:rotate-45 transition-transform duration-500" />
            <span>Groq Credentials</span>
          </div>
          <span
            className={`h-2 w-2 rounded-full ring-4 shadow-sm ${
              hasApiKey
                ? "bg-emerald-500 ring-emerald-500/20"
                : "bg-amber-500 ring-amber-500/20"
            }`}
          />
        </button>
      </div>
    </aside>
  );
}
