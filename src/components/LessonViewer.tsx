import React, { useState } from "react";
import { X, Play, Volume2, BookPlus, CheckCircle, AlertCircle, Award } from "lucide-react";
import { Lesson, CEFRLevel, VocabularyItem } from "@/types";
import { saveFlashcard } from "@/lib/storage";
import confetti from "canvas-confetti";

interface LessonViewerProps {
  lesson: Lesson;
  level: CEFRLevel;
  onClose: () => void;
  onLessonComplete: (xpReward: number) => void;
  isAlreadyCompleted: boolean;
}

export default function LessonViewer({
  lesson,
  level,
  onClose,
  onLessonComplete,
  isAlreadyCompleted,
}: LessonViewerProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [savedVocab, setSavedVocab] = useState<Record<string, boolean>>({});

  const handleSpeakText = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(lesson.readingText);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSaveVocab = (vocab: VocabularyItem) => {
    saveFlashcard({
      word: vocab.word,
      translation: "", // user/AI can fill this in study session
      definition: vocab.definition,
      example: vocab.example,
      level: level,
      status: "learning",
    });
    setSavedVocab((prev) => ({ ...prev, [vocab.word]: true }));
  };

  const handleSubmitQuiz = () => {
    if (selectedAnswer === null) return;

    setQuizSubmitted(true);
    const correct = selectedAnswer === lesson.quiz.answerIndex;
    setIsCorrect(correct);

    if (correct) {
      // Confetti burst for achievements!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0ea5e9", "#38bdf8", "#0284c7"],
      });
      onLessonComplete(lesson.xpReward);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/30 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Main Container */}
      <div className="relative w-full max-w-5xl rounded-3xl bg-white border border-card-border shadow-2xl overflow-hidden z-10 glass-panel flex flex-col md:flex-row h-[90vh]">
        
        {/* Glow accent */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-20 bg-primary/5 blur-3xl rounded-full" />

        {/* Left Panel: Content & Reading */}
        <div className="flex-1 p-6 md:p-8 flex flex-col overflow-y-auto border-b md:border-b-0 md:border-r border-card-border/70">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-card-border/50">
            <div>
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md">
                Level {level} • {lesson.duration}
              </span>
              <h2 className="text-xl font-extrabold text-slate-800 tracking-tight mt-2">{lesson.title}</h2>
            </div>
            
            {/* Audio speaker */}
            <button
              onClick={handleSpeakText}
              className="p-2.5 rounded-xl border border-card-border text-slate-600 hover:text-primary hover:border-primary/45 bg-slate-50 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold group"
              title="Listen to Reading Text"
            >
              <Volume2 className="h-4.5 w-4.5 text-primary group-hover:scale-110 transition-transform" />
              <span>Listen</span>
            </button>
          </div>

          {/* Reading text section */}
          <div className="flex-1 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Reading Passageway</h3>
            <div className="bg-slate-50 rounded-2xl p-5 border border-card-border shadow-inner font-serif text-slate-700 text-base md:text-lg leading-relaxed antialiased select-text">
              {lesson.readingText}
            </div>
          </div>

          {/* Vocabulary Builder (under reading) */}
          <div className="mt-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Core Vocabulary Items</h3>
            <div className="grid grid-cols-1 gap-3.5">
              {lesson.vocabulary.map((vocab) => {
                const isSaved = savedVocab[vocab.word];
                return (
                  <div 
                    key={vocab.word}
                    className="p-4 rounded-xl bg-slate-50 border border-card-border flex items-center justify-between gap-4 group/item hover:border-primary/30 transition-all shadow-2xs"
                  >
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold text-slate-800 tracking-tight">{vocab.word}</span>
                        <span className="text-[10px] text-slate-400 font-semibold italic">vocabulary</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 font-medium">{vocab.definition}</p>
                      <p className="text-[11px] text-primary mt-1 italic font-semibold">"{vocab.example}"</p>
                    </div>

                    <button
                      onClick={() => handleSaveVocab(vocab)}
                      disabled={isSaved}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                        isSaved
                          ? "border-emerald-500 bg-emerald-50 text-emerald-600 shadow-2xs"
                          : "border-card-border text-slate-500 hover:bg-slate-100 hover:text-slate-850"
                      }`}
                    >
                      <BookPlus className="h-4 w-4" />
                      <span>{isSaved ? "Saved" : "Save"}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Panel: Interactive Quiz */}
        <div className="w-full md:w-[400px] p-6 md:p-8 flex flex-col bg-slate-50/50 justify-between overflow-y-auto border-t md:border-t-0 md:border-l border-card-border">
          
          <div className="flex flex-col gap-6">
            {/* Header / XP display */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/25">
                  <Award className="h-4 w-4 text-primary" />
                </div>
                <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">Lesson Quiz</span>
              </div>
              
              <button 
                onClick={onClose}
                className="text-slate-500 hover:text-slate-800 hover:bg-slate-100 p-1.5 rounded-lg transition-all cursor-pointer md:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quiz Context */}
            <div className="flex flex-col gap-4 mt-2">
              <span className="text-xs font-bold uppercase text-slate-400 tracking-widest">Question</span>
              <p className="text-sm font-semibold text-slate-800 leading-relaxed">{lesson.quiz.question}</p>

              {/* Choices */}
              <div className="flex flex-col gap-2.5 mt-2">
                {lesson.quiz.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  let cardStyle = "border-card-border hover:border-primary/30 text-slate-650 bg-white shadow-2xs";
                  
                  if (isSelected) {
                    cardStyle = "border-primary bg-primary/5 text-primary-hover font-bold ring-1 ring-primary";
                  }

                  if (quizSubmitted) {
                    if (index === lesson.quiz.answerIndex) {
                      cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-600 font-bold";
                    } else if (isSelected && !isCorrect) {
                      cardStyle = "border-rose-500 bg-rose-50 text-rose-600 font-bold";
                    }
                  }

                  return (
                    <button
                      key={option}
                      onClick={() => !quizSubmitted && setSelectedAnswer(index)}
                      disabled={quizSubmitted}
                      className={`w-full text-left px-4 py-3.5 rounded-xl text-xs font-semibold transition-all border flex items-center justify-between cursor-pointer disabled:cursor-not-allowed ${cardStyle}`}
                    >
                      <span>{option}</span>
                      <span className={`h-4 w-4 rounded-full border text-[9px] flex items-center justify-center font-extrabold shrink-0 ml-3 ${
                        isSelected ? "border-primary bg-primary text-white" : "border-slate-300 text-slate-400"
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Feedback alert */}
            {quizSubmitted && (
              <div className={`rounded-2xl p-4 border flex items-start gap-3 text-xs animate-fadeIn ${
                isCorrect 
                  ? "bg-emerald-50 border-emerald-250 text-emerald-600 shadow-2xs" 
                  : "bg-rose-50 border-rose-200/60 text-rose-600 shadow-2xs"
              }`}>
                {isCorrect ? (
                  <CheckCircle className="h-5 w-5 mt-0.5 text-emerald-500 shrink-0" />
                ) : (
                  <AlertCircle className="h-5 w-5 mt-0.5 text-rose-500 shrink-0" />
                )}
                <div>
                  <p className="font-bold mb-1">{isCorrect ? "Brilliant Work! Correct Answer" : "Incorrect. Let's analyze"}</p>
                  <p className="text-[10px] text-slate-600 font-medium leading-relaxed">{lesson.quiz.explanation}</p>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-col gap-3.5 mt-8 border-t border-card-border/60 pt-5">
            {isAlreadyCompleted && (
              <p className="text-[10px] text-center text-slate-400 font-medium tracking-wide">
                ⭐ You already completed this lesson and claimed the {lesson.xpReward} XP.
              </p>
            )}

            {!quizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={selectedAnswer === null}
                className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold tracking-wider uppercase transition-all shadow-lg shadow-primary/20 disabled:opacity-40 disabled:hover:bg-primary disabled:shadow-none cursor-pointer"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={onClose}
                className="w-full py-3.5 rounded-xl bg-white border border-card-border hover:bg-slate-50 text-slate-700 shadow-xs text-xs font-bold tracking-wider uppercase transition-all cursor-pointer"
              >
                {isCorrect ? "Complete Lesson" : "Close Lesson"}
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
