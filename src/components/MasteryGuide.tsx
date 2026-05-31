import React, { useState } from "react";
import { GraduationCap, Sparkles, BookOpen, Bookmark, ChevronDown, ChevronUp, Star, Award, Zap, HelpCircle } from "lucide-react";
import { GRAMMAR_DATA, MNEMONICS_DATA } from "../lib/masteryData";

type GuideTab = "a1a2" | "b1b2" | "c1c2";

export default function MasteryGuide() {
  const [activeTab, setActiveTab] = useState<GuideTab>("a1a2");
  const [expandedMnemonicId, setExpandedMnemonicId] = useState<string | null>(null);

  const toggleMnemonic = (id: string) => {
    setExpandedMnemonicId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex-1 p-6 md:p-10 flex flex-col gap-10 max-w-6xl mx-auto w-full">
      
      {/* Decorative radial glows */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/5 blur-3xl rounded-full" />

      {/* Header Visual Deck */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-3xl bg-white border border-card-border glass-card shadow-sm relative overflow-hidden">
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="flex-1 z-10">
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary flex items-center gap-1.5 mb-2 animate-pulse">
            <GraduationCap className="h-4 w-4" /> Mastery Reference Guide
          </span>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none mb-2">Grammar & Mnemonic Handbooks</h2>
          <p className="text-xs text-slate-655 mt-1.5 max-w-2xl leading-relaxed">
            Unravel essential English grammar blueprints grouped by CEFR milestones. Access curated cheat sheets and highly effective "Jembatan Keledai" (Mnemonics) to master structural rules easily!
          </p>
        </div>

        <div className="bg-slate-50 border border-card-border rounded-2xl p-4 flex flex-col shrink-0 gap-1.5 z-10 max-w-[200px] text-center shadow-xs">
          <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Cheat Sheet Status</span>
          <span className="text-base font-extrabold text-slate-800">20 Blueprints / Level</span>
          <span className="text-[10px] text-primary font-semibold tracking-wide flex items-center justify-center gap-1">
            <Zap className="h-3 w-3 fill-primary/15" /> Active reference
          </span>
        </div>

      </div>

      {/* Tab Switcher */}
      <div className="flex items-center justify-start bg-white border border-card-border p-1.5 rounded-2xl gap-1 shrink-0 w-fit shadow-xs">
        <button
          onClick={() => setActiveTab("a1a2")}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
            activeTab === "a1a2"
              ? "bg-primary text-white shadow-md shadow-primary/10"
              : "text-slate-600 hover:text-primary-hover"
          }`}
        >
          A1-A2 Foundation
        </button>

        <button
          onClick={() => setActiveTab("b1b2")}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
            activeTab === "b1b2"
              ? "bg-primary text-white shadow-md shadow-primary/10"
              : "text-slate-600 hover:text-primary-hover"
          }`}
        >
          B1-B2 Fluency
        </button>

        <button
          onClick={() => setActiveTab("c1c2")}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
            activeTab === "c1c2"
              ? "bg-primary text-white shadow-md shadow-primary/10"
              : "text-slate-600 hover:text-primary-hover"
          }`}
        >
          C1-C2 Mastery
        </button>
      </div>

      {/* Main Content Layout Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Grammar summaries (65% width equivalent across 3-cols) */}
        <div className="lg:col-span-2 flex flex-col gap-6.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 tracking-widest px-1">
            Grammar & Structural blueprint
          </h3>

          <div className="rounded-3xl border border-card-border bg-white p-6 flex flex-col gap-6.5 shadow-sm max-h-[800px] overflow-y-auto min-h-0">
            {GRAMMAR_DATA[activeTab].map((topic) => (
              <div key={topic.id} className="p-5 rounded-2xl bg-slate-50 border border-card-border/60 flex flex-col gap-3 shadow-xs transition-all duration-300 hover:shadow-md hover:bg-slate-50/80">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                  <span className="text-xs font-black text-primary uppercase tracking-widest">
                    {topic.title}
                  </span>
                  {topic.formula && (
                    <span className="text-[9px] uppercase font-bold px-2.5 py-0.5 rounded border bg-[#0ea5e9]/10 text-[#0ea5e9] border-[#0ea5e9]/20 font-mono self-start md:self-auto select-all">
                      {topic.formula}
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col gap-1 mt-0.5">
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold">
                    {topic.desc}
                  </p>
                  <p className="text-[10px] text-slate-400 italic font-medium">
                    {topic.translation}
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-card-border/50 flex flex-col gap-1 shadow-2xs font-sans mt-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">
                    Example / Contoh
                  </span>
                  <p className="text-xs font-semibold text-slate-700 italic">
                    "{topic.example}"
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Jembatan Keledai / Mnemonics (35% width) */}
        <div className="flex flex-col gap-6.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 tracking-widest px-1">
            Jembatan Keledai (Mnemonics)
          </h3>

          <div className="flex flex-col gap-5.5">
            {MNEMONICS_DATA[activeTab].map((m) => {
              const isExpanded = expandedMnemonicId === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => toggleMnemonic(m.id)}
                  className={`rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                    isExpanded
                      ? "bg-white border-primary/30 shadow-md"
                      : "bg-white border-card-border hover:border-card-border/60 hover:bg-slate-50 hover:shadow-sm"
                  }`}
                >
                  
                  {/* Card header */}
                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[8.5px] uppercase font-black px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 tracking-wider">
                        {m.badge}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-slate-500" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-500" />
                      )}
                    </div>

                    <h4 className="font-extrabold text-slate-800 text-sm mt-1">{m.name}</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed font-semibold">{m.shortDesc}</p>
                  </div>

                  {/* Expandable Body details */}
                  {isExpanded && (
                    <div className="p-5 pt-0 border-t border-card-border/40 flex flex-col gap-4 animate-slideDown select-text">
                      
                      {/* Formula */}
                      <div className="flex flex-col gap-1.5 mt-3">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Formula</span>
                        <span className="text-xs font-black text-slate-800 bg-slate-50 border border-card-border p-2.5 rounded-xl text-center select-all font-mono">
                          {m.detailedFormula}
                        </span>
                      </div>

                      {/* Breakdown lists */}
                      <div className="flex flex-col gap-2 mt-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Acronym Breakdown</span>
                        
                        <div className="flex flex-col gap-2">
                          {m.breakdown.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-3 text-xs bg-slate-50 p-2.5 rounded-xl border border-card-border/30 shadow-2xs">
                              <span className="h-6 w-6 rounded-lg bg-primary/10 border border-primary/25 text-primary text-xs font-extrabold flex items-center justify-center shrink-0">
                                {item.char}
                              </span>
                              <div className="flex-1">
                                <span className="font-black text-slate-800">{item.word}</span>
                                <p className="text-[10px] text-slate-500 font-semibold mt-0.5 leading-relaxed">{item.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Indonesian explanation / Example */}
                      <div className="p-3.5 bg-slate-50 border border-card-border rounded-xl text-[10px] text-slate-600 font-medium leading-relaxed mt-1">
                        💡 <strong>Tips Belajar</strong>: {m.example}
                      </div>

                    </div>
                  )}

                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
