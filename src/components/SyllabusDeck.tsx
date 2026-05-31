import React, { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, PlayCircle, PlusCircle, Trash2, Cpu, Loader, AlertTriangle, Sparkles, Award } from "lucide-react";
import { CEFRLevel, Module, Lesson, UserProgress } from "@/types";
import { CORE_SYLLABUS } from "@/lib/syllabusData";
import { getCustomModules, saveCustomModule, deleteCustomModule, completeLesson } from "@/lib/storage";
import { generateCustomModule } from "@/lib/groq";
import LessonViewer from "./LessonViewer";
import confetti from "canvas-confetti";

interface SyllabusDeckProps {
  progress: UserProgress;
  onProgressUpdate: (updated: UserProgress) => void;
  hasApiKey: boolean;
  onOpenSettings: () => void;
}

export default function SyllabusDeck({
  progress,
  onProgressUpdate,
  hasApiKey,
  onOpenSettings,
}: SyllabusDeckProps) {
  const [expandedLevels, setExpandedLevels] = useState<Record<CEFRLevel, boolean>>({
    A1: true,
    A2: false,
    B1: false,
    B2: false,
    C1: false,
    C2: false,
  });

  const [customModules, setCustomModules] = useState<Module[]>([]);
  const [activeLesson, setActiveLesson] = useState<{ lesson: Lesson; level: CEFRLevel } | null>(null);
  
  // Custom Course Generator Modal State
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);
  const [topic, setTopic] = useState("");
  const [levelSelect, setLevelSelect] = useState<CEFRLevel>("B1");
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  useEffect(() => {
    setCustomModules(getCustomModules());
  }, []);

  const toggleLevel = (level: CEFRLevel) => {
    setExpandedLevels((prev) => ({ ...prev, [level]: !prev[level] }));
  };

  const handleLessonComplete = (xpReward: number) => {
    if (!activeLesson) return;
    const updated = completeLesson(activeLesson.lesson.id, xpReward);
    onProgressUpdate(updated);
  };

  const handleDeleteCustomModule = (moduleId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = deleteCustomModule(moduleId);
    setCustomModules(updated);
  };

  const handleGenerateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    if (!hasApiKey) {
      setGenError("Groq API Key is missing. Please configure it in configurations first.");
      return;
    }

    setGenerating(true);
    setGenError("");

    try {
      const newModule = await generateCustomModule(topic.trim(), levelSelect);
      saveCustomModule(newModule);
      setCustomModules(getCustomModules());
      
      // Close modal and celebrate
      setIsGeneratorOpen(false);
      setTopic("");
      
      // Expand target level automatically to show the new module
      setExpandedLevels((prev) => ({ ...prev, [levelSelect]: true }));

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
        colors: ["#0ea5e9", "#f43f5e", "#fbbf24"],
      });
    } catch (err: unknown) {
      setGenError(err instanceof Error ? err.message : "Failed to compile AI course. Please check connection.");
    } finally {
      setGenerating(false);
    }
  };

  // Get total progress percentage of core and custom courses
  const getProgressStats = () => {
    const totalLessonsList: string[] = [];
    
    // Core
    Object.values(CORE_SYLLABUS).forEach((mods) => {
      mods.forEach((mod) => {
        mod.lessons.forEach((l) => totalLessonsList.push(l.id));
      });
    });

    // Custom
    customModules.forEach((mod) => {
      mod.lessons.forEach((l) => totalLessonsList.push(l.id));
    });

    const totalCount = totalLessonsList.length;
    const completedCount = progress.completedLessonIds.filter(id => totalLessonsList.includes(id)).length;
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return { totalCount, completedCount, percentage };
  };

  const { percentage, completedCount, totalCount } = getProgressStats();

  const levels: CEFRLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

  const levelInfo: Record<CEFRLevel, { name: string; tag: string; desc: string }> = {
    A1: { name: "Beginner", tag: "Breakthrough", desc: "Understand basic everyday expressions and direct phrases." },
    A2: { name: "Elementary", tag: "Waystage", desc: "Express simple tasks, background history, and immediate environment items." },
    B1: { name: "Intermediate", tag: "Threshold", desc: "Handle travel scenarios, family topics, and clarify personal reasons." },
    B2: { name: "Upper Intermediate", tag: "Vantage", desc: "Interact fluently, comprehend technical debates, and compose arguments." },
    C1: { name: "Advanced", tag: "Effective Operational", desc: "Appreciate implicit meanings, speak flexibly, and manage structured reports." },
    C2: { name: "Proficiency", tag: "Mastery", desc: "Decipher subtext effortlessly, convey extreme nuances, and speak with eloquence." },
  };

  return (
    <div className="flex-1 p-6 md:p-10 flex flex-col gap-10 max-w-6xl mx-auto w-full">
      
      {/* Visual Header / Metrics Dashboard */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-3xl bg-white border border-card-border glass-card shadow-sm relative overflow-hidden">
        
        {/* Decorative Grid backdrop */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e905_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e905_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="flex-1 z-10">
          <span className="text-[10px] uppercase font-bold tracking-widest text-primary flex items-center gap-1.5 mb-2">
            <Sparkles className="h-3.5 w-3.5" /> Welcome Back, Scholar
          </span>
          <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight leading-none mb-2">SaaS Modular Mastery Dashboard</h2>
          <p className="text-sm text-slate-600 max-w-xl">
            Acquire fluent English skills through our structured CEFR curriculum or compile custom AI courses matching your specific profession.
          </p>
        </div>

        {/* Progress Circular visual */}
        <div className="flex items-center gap-6 z-10 shrink-0">
          <div className="relative h-20 w-20 flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="absolute inset-0 h-full w-full transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-slate-100"
                strokeWidth="6"
                fill="transparent"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-primary transition-all duration-1000 ease-out"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 * (1 - percentage / 100)}
                strokeLinecap="round"
              />
            </svg>
            <span className="text-base font-black text-slate-800">{percentage}%</span>
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Overall Syllabus Progress</span>
            <span className="text-lg font-black text-slate-800 tracking-tight">{completedCount} / {totalCount} Lessons</span>
            <span className="text-xs text-slate-500 font-semibold mt-0.5">Lessons Complete</span>
          </div>
        </div>

      </div>

      {/* Primary Action Panel: AI Course Builder Trigger */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-50 via-white to-slate-50 border border-card-border/60 flex flex-col md:flex-row items-center justify-between gap-6 relative shadow-sm overflow-hidden">
        
        <div className="absolute -right-32 -bottom-32 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="flex items-center gap-4.5">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0 shadow-sm">
            <Cpu className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
              Generate Custom AI Course
              <span className="text-[9px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 border border-amber-500/20">
                Llama 3.3
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-lg leading-relaxed">
              Dynamically draft custom interactive lesson decks on any subject (e.g. "Polite Job Interview Negotation", "English for Hotel Managers").
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsGeneratorOpen(true)}
          className="px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md shadow-primary/10 flex items-center gap-2 cursor-pointer shrink-0 z-10"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          <span>Launch AI Builder</span>
        </button>
      </div>

      {/* CEFR Level Accordion Deck */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 tracking-widest mb-2 px-1">
          Syllabus Levels (CEFR Alignment)
        </h3>

        {levels.map((lvl) => {
          const isExpanded = expandedLevels[lvl];
          const info = levelInfo[lvl];
          
          // Core Modules at this level
          const coreMods = CORE_SYLLABUS[lvl] || [];
          
          // Custom Modules at this level
          const custMods = customModules.filter((m) => m.cefrLevel === lvl);
          
          const allMods = [...coreMods, ...custMods];
          const totalLessons = allMods.reduce((acc, m) => acc + m.lessons.length, 0);

          return (
            <div
              key={lvl}
              className={`rounded-3xl border transition-all duration-500 overflow-hidden ${
                isExpanded 
                  ? "bg-white border-card-border/60 shadow-md" 
                  : "bg-white/60 border-card-border/30 hover:border-card-border/60 hover:shadow-sm"
              }`}
            >
              {/* Level Accordion Header */}
              <div
                onClick={() => toggleLevel(lvl)}
                className="p-5 md:p-6 flex items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center font-black text-lg transition-all ${
                    isExpanded 
                      ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105" 
                      : "bg-slate-50 text-slate-500 border border-card-border/40"
                  }`}>
                    {lvl}
                  </div>
 
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h4 className="font-extrabold text-slate-800 text-base tracking-tight">{info.name}</h4>
                      <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-50 border border-card-border/40 text-slate-600 font-semibold tracking-wide">
                        {info.tag}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1.5 hidden md:block max-w-xl leading-relaxed">{info.desc}</p>
                  </div>
                </div>
 
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-card-border/40">
                    {allMods.length} Modules ({totalLessons} Lessons)
                  </span>
                  
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-slate-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-500" />
                  )}
                </div>
              </div>

              {/* Level Accordion Content */}
              {isExpanded && (
                <div className="p-6 pt-0 border-t border-card-border/30 flex flex-col gap-6 animate-slideDown">
                  {allMods.length === 0 ? (
                    <div className="text-center py-8 text-xs text-slate-500 font-medium">
                      No modules available in Level {lvl} yet. Draft an AI course!
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                      {allMods.map((mod) => (
                        <div
                          key={mod.id}
                          className="rounded-2xl p-5 bg-slate-50/50 border border-card-border/60 shadow-sm hover:border-primary/25 hover:shadow-md transition-all group flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3.5">
                              {mod.isCustom ? (
                                <span className="text-[8.5px] uppercase font-black px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 border border-amber-500/20 tracking-wider flex items-center gap-1">
                                  <Cpu className="h-3 w-3" /> AI Custom
                                </span>
                              ) : (
                                <span className="text-[8.5px] uppercase font-black px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 tracking-wider">
                                  Core Course
                                </span>
                              )}
 
                              {mod.isCustom && (
                                <button
                                  onClick={(e) => handleDeleteCustomModule(mod.id, e)}
                                  className="text-slate-400 hover:text-rose-500 p-1.5 rounded-lg transition-all cursor-pointer hover:bg-slate-100"
                                  title="Delete Custom Course"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
 
                            <h5 className="font-extrabold text-slate-800 text-sm leading-snug tracking-tight mb-1">{mod.title}</h5>
                            <p className="text-xs text-slate-500 font-medium mb-5 leading-relaxed">{mod.description}</p>
                          </div>
 
                          {/* Lessons Deck */}
                          <div className="flex flex-col gap-2 border-t border-card-border/30 pt-4">
                            <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Lessons Deck</span>
                            {mod.lessons.map((lesson) => {
                              const isCompleted = progress.completedLessonIds.includes(lesson.id);
                              return (
                                <button
                                  key={lesson.id}
                                  onClick={() => setActiveLesson({ lesson, level: lvl })}
                                  className="w-full text-left px-3 py-2.5 rounded-xl border border-card-border/40 hover:border-primary/30 bg-white text-xs font-semibold flex items-center justify-between group/lesson cursor-pointer transition-all hover:bg-slate-50"
                                  >
                                  <div className="flex items-center gap-2">
                                    <PlayCircle className="h-4.5 w-4.5 text-slate-400 group-hover/lesson:text-primary transition-colors" />
                                    <span className="text-slate-650 group-hover/lesson:text-slate-900 transition-colors">
                                      {lesson.title}
                                    </span>
                                  </div>
 
                                  <div className="flex items-center gap-2.5">
                                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{lesson.duration}</span>
                                    {isCompleted ? (
                                      <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-sm" />
                                    ) : (
                                      <span className="h-2 w-2 rounded-full bg-slate-300" />
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* AI Custom Course Builder Modal */}
      {isGeneratorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-md transition-opacity duration-300"
            onClick={() => !generating && setIsGeneratorOpen(false)}
          />
 
          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-card-border shadow-2xl p-6 md:p-8 flex flex-col gap-6 overflow-hidden z-10 glass-panel">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-card-border/50 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Cpu className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800 tracking-tight">AI Custom Course Builder</h2>
                  <p className="text-xs text-slate-500">Instruct Groq to compile a personalized curriculum module</p>
                </div>
              </div>
            </div>
 
            {/* Error alerts */}
            {genError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-600 rounded-xl p-3.5 flex items-start gap-2.5 text-xs animate-fadeIn">
                <AlertTriangle className="h-4.5 w-4.5 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold">Generation Failed</p>
                  <p className="text-[10px] text-rose-500 font-medium">{genError}</p>
                </div>
              </div>
            )}
 
            {/* Loading / Generating State */}
            {generating ? (
              <div className="py-12 flex flex-col items-center justify-center gap-4 text-center">
                <Loader className="h-10 w-10 text-primary animate-spin" />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 tracking-tight">AI English Architect is Drafting...</h4>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-xs leading-relaxed">
                    Compiling professional reading texts, picking out key grammar words, and generating single-choice quizzes.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGenerateCourse} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Course Subject / Topic</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. English for Hotel Receptionists, Slangs in Seattle..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium"
                  />
                </div>
 
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Target CEFR Level</label>
                  <select
                    value={levelSelect}
                    onChange={(e) => setLevelSelect(e.target.value as CEFRLevel)}
                    className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none transition-all cursor-pointer font-medium"
                  >
                    <option value="A1">Level A1 - Beginner</option>
                    <option value="A2">Level A2 - Elementary</option>
                    <option value="B1">Level B1 - Intermediate</option>
                    <option value="B2">Level B2 - Upper Intermediate</option>
                    <option value="C1">Level C1 - Advanced</option>
                    <option value="C2">Level C2 - Proficiency</option>
                  </select>
                </div>
 
                <p className="text-[10px] text-slate-400 leading-relaxed mt-1">
                  💡 High-fidelity modules typically take 5-10 seconds to generate depending on Groq network speeds. Key is required.
                </p>
 
                {/* Actions */}
                <div className="flex items-center justify-end gap-3 border-t border-card-border/50 pt-4 mt-2">
                  <button
                    type="button"
                    onClick={() => setIsGeneratorOpen(false)}
                    className="px-4 py-2 rounded-xl border border-card-border text-slate-650 hover:text-slate-800 text-xs font-semibold cursor-pointer hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md shadow-primary/10 cursor-pointer"
                  >
                    Draft Course
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Lesson Viewer Modal */}
      {activeLesson && (
        <LessonViewer
          lesson={activeLesson.lesson}
          level={activeLesson.level}
          isAlreadyCompleted={progress.completedLessonIds.includes(activeLesson.lesson.id)}
          onClose={() => setActiveLesson(null)}
          onLessonComplete={handleLessonComplete}
        />
      )}

    </div>
  );
}
