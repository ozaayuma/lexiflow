"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import SyllabusDeck from "@/components/SyllabusDeck";
import RoleplaySuite from "@/components/RoleplaySuite";
import VocabularyBook from "@/components/VocabularyBook";
import MasteryGuide from "@/components/MasteryGuide";
import IeltsSuite from "@/components/IeltsSuite";
import SlangHub from "@/components/SlangHub";
import IdiomExpress from "@/components/IdiomExpress";
import SettingsModal from "@/components/SettingsModal";
import { UserProgress } from "@/types";
import { getUserProgress, getGroqApiKey, addXp } from "@/lib/storage";

export default function Home() {
  const [currentView, setCurrentView] = useState("syllabus");
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Initialize storage states
  useEffect(() => {
    setProgress(getUserProgress());
    setHasApiKey(!!getGroqApiKey());
  }, []);

  const handleProgressUpdate = (updated: UserProgress) => {
    setProgress(updated);
  };

  const handleAddXp = (amount: number) => {
    const updated = addXp(amount);
    setProgress(updated);
  };

  const handleKeySaved = () => {
    setHasApiKey(!!getGroqApiKey());
  };

  // If progress is not loaded yet (SSR safety), render a dark skeleton loading screen
  if (!progress) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background text-slate-400 font-bold uppercase tracking-wider text-xs">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span>Synchronizing LexiFlow...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-slate-800 overflow-hidden">
      
      {/* SaaS Sidebar */}
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        xp={progress.xp}
        streak={progress.streak}
        activeLevel={progress.activeLevel}
        onOpenSettings={() => setIsSettingsOpen(true)}
        hasApiKey={hasApiKey}
      />

      {/* Main Workspace Frame */}
      <main className="flex-1 h-screen overflow-y-auto bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.06),transparent_50%)]">
        {currentView === "syllabus" && (
          <SyllabusDeck
            progress={progress}
            onProgressUpdate={handleProgressUpdate}
            hasApiKey={hasApiKey}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}
        
        {currentView === "chat" && (
          <RoleplaySuite
            hasApiKey={hasApiKey}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}
        
        {currentView === "vocab" && (
          <VocabularyBook />
        )}

        {currentView === "guide" && (
          <MasteryGuide />
        )}

        {currentView === "ielts" && (
          <IeltsSuite hasApiKey={hasApiKey} onOpenSettings={() => setIsSettingsOpen(true)} />
        )}

        {currentView === "slang" && (
          <SlangHub hasApiKey={hasApiKey} onOpenSettings={() => setIsSettingsOpen(true)} />
        )}

        {currentView === "idioms" && (
          <IdiomExpress
            hasApiKey={hasApiKey}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onAddXp={handleAddXp}
          />
        )}
      </main>

      {/* Groq API Configurator Overlay */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onKeySaved={handleKeySaved}
      />

    </div>
  );
}
