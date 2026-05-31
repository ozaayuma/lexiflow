import React, { useState, useEffect } from "react";
import { BookMarked, PlusCircle, Trash2, CheckCircle, RotateCw, HelpCircle, Edit3, X, Save, Sparkles, Volume2 } from "lucide-react";
import { Flashcard, CEFRLevel } from "@/types";
import { getFlashcards, saveFlashcard, deleteFlashcard, updateFlashcardStatus } from "@/lib/storage";

export default function VocabularyBook() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [filter, setFilter] = useState<"all" | "learning" | "mastered">("all");
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  
  // Custom Card Creator state
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [newWord, setNewWord] = useState("");
  const [newTranslation, setNewTranslation] = useState("");
  const [newDefinition, setNewDefinition] = useState("");
  const [newExample, setNewExample] = useState("");
  const [newLevel, setNewLevel] = useState<CEFRLevel>("B1");

  // Editing state
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editWord, setEditWord] = useState("");
  const [editTranslation, setEditTranslation] = useState("");
  const [editDefinition, setEditDefinition] = useState("");
  const [editExample, setEditExample] = useState("");
  const [editLevel, setEditLevel] = useState<CEFRLevel>("B1");

  useEffect(() => {
    setCards(getFlashcards());
  }, []);

  const handleFlip = (id: string, e: React.MouseEvent) => {
    // If clicking action buttons, do not flip card
    const target = e.target as HTMLElement;
    if (target.closest(".action-btn")) return;

    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim()) return;

    const updated = saveFlashcard({
      word: newWord.trim(),
      translation: newTranslation.trim(),
      definition: newDefinition.trim(),
      example: newExample.trim(),
      level: newLevel,
      status: "learning",
    });

    setCards(updated);
    setIsCreatorOpen(false);
    
    // Reset Form
    setNewWord("");
    setNewTranslation("");
    setNewDefinition("");
    setNewExample("");
    setNewLevel("B1");
  };

  const handleDeleteCard = (id: string) => {
    const updated = deleteFlashcard(id);
    setCards(updated);
  };

  const handleToggleStatus = (id: string, currentStatus: "learning" | "mastered") => {
    const nextStatus = currentStatus === "learning" ? "mastered" : "learning";
    const updated = updateFlashcardStatus(id, nextStatus);
    setCards(updated);
  };

  const speakWord = (word: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleStartEdit = (card: Flashcard) => {
    setEditingCardId(card.id);
    setEditWord(card.word);
    setEditTranslation(card.translation);
    setEditDefinition(card.definition);
    setEditExample(card.example);
    setEditLevel(card.level);
  };

  const handleSaveEdit = () => {
    if (!editingCardId) return;

    const updated = saveFlashcard({
      id: editingCardId,
      word: editWord.trim(),
      translation: editTranslation.trim(),
      definition: editDefinition.trim(),
      example: editExample.trim(),
      level: editLevel,
      status: cards.find((c) => c.id === editingCardId)?.status || "learning",
    });

    setCards(updated);
    setEditingCardId(null);
  };

  const filteredCards = cards.filter((c) => {
    if (filter === "all") return true;
    return c.status === filter;
  });

  const masteredCount = cards.filter((c) => c.status === "mastered").length;

  return (
    <div className="flex-1 p-6 md:p-10 flex flex-col gap-10 max-w-6xl mx-auto w-full">
      
      {/* 3D Transform Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}} />

      {/* Header Visual Stats card */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-3xl bg-white border border-card-border glass-card shadow-sm relative overflow-hidden">
        
        <div className="absolute -left-32 -top-32 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />

        <div className="flex items-center gap-4.5 z-10">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0 shadow-sm">
            <BookMarked className="h-6 w-6 text-primary" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-primary flex items-center gap-1.5 mb-1">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Active Vocabulary Book
            </span>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight leading-none mb-2">Interactive Flashcards Deck</h2>
            <p className="text-xs text-slate-655 mt-1 max-w-lg leading-relaxed">
              Maintain your personalized active vocabulary catalog. Save words during lessons or chats, and study them via these 3D Flipping Cards!
            </p>
          </div>
        </div>

        {/* Mastered statistics indicator */}
        <div className="bg-slate-50 border border-card-border rounded-2xl px-5 py-4 flex flex-col items-center gap-1 shrink-0 z-10 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Mastery Achievements</span>
          <span className="text-2xl font-extrabold text-slate-800 tracking-tight leading-none mt-1">
            {masteredCount} / {cards.length}
          </span>
          <span className="text-[10px] text-emerald-600 font-semibold tracking-wide flex items-center gap-1 mt-1">
            <CheckCircle className="h-3 w-3" /> Words Mastered
          </span>
        </div>

      </div>

      {/* Controller: Tabs & Custom Builder button */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-card-border/40 pb-4">
        
        {/* Navigation Tabs */}
        <div className="flex items-center bg-white border border-card-border p-1.5 rounded-2xl gap-1 shrink-0 shadow-xs">
          <button
            onClick={() => setFilter("all")}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
              filter === "all"
                ? "bg-primary text-white shadow-md shadow-primary/10"
                : "text-slate-600 hover:text-primary-hover"
            }`}
          >
            All Cards
          </button>
          
          <button
            onClick={() => setFilter("learning")}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
              filter === "learning"
                ? "bg-primary text-white shadow-md shadow-primary/10"
                : "text-slate-600 hover:text-primary-hover"
            }`}
          >
            Learning ({cards.filter(c => c.status === 'learning').length})
          </button>
          
          <button
            onClick={() => setFilter("mastered")}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
              filter === "mastered"
                ? "bg-primary text-white shadow-md shadow-primary/10"
                : "text-slate-600 hover:text-primary-hover"
            }`}
          >
            Mastered ({masteredCount})
          </button>
        </div>

        {/* Create Manual word */}
        <button
          onClick={() => setIsCreatorOpen(true)}
          className="px-5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md shadow-primary/10 flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle className="h-4.5 w-4.5" />
          <span>Add Custom Word</span>
        </button>

      </div>

      {/* Flipping Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 gap-3 max-w-sm mx-auto animate-fadeIn">
          <div className="h-10 w-10 rounded-xl bg-slate-50 border border-card-border flex items-center justify-center">
            <HelpCircle className="h-5 w-5 text-slate-400" />
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider">No Cards Displayed</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-[240px] mx-auto leading-relaxed">
              Start adding words directly from Lesson view, AI correction dialogs, or use the Add Custom Word builder above!
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6.5">
          {filteredCards.map((card) => {
            const isFlipped = !!flippedCards[card.id];
            const isMastered = card.status === "mastered";
            
            return (
              <div
                key={card.id}
                onClick={(e) => handleFlip(card.id, e)}
                className="h-[250px] w-full perspective-1000 cursor-pointer select-none group"
              >
                <div className={`relative h-full w-full preserve-3d transition-transform duration-700 ease-out border border-card-border rounded-3xl ${
                  isFlipped ? "rotate-y-180 bg-white border-primary/30 shadow-md" : "bg-white hover:border-primary/30 shadow-xs hover:shadow-sm"
                }`}>
                  
                  {/* FRONT FACE */}
                  <div className="absolute inset-0 backface-hidden p-6 flex flex-col justify-between z-10">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 tracking-wider">
                        CEFR Level {card.level}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); speakWord(card.word); }}
                          className="action-btn text-slate-450 hover:text-primary hover:bg-slate-100 p-1.5 rounded-lg transition-all"
                          title="Read vocabulary word"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>

                        <button
                          onClick={(e) => { e.stopPropagation(); handleToggleStatus(card.id, card.status); }}
                          className={`action-btn p-1.5 rounded-lg border transition-all ${
                            isMastered
                              ? "bg-emerald-50 border-emerald-250 text-emerald-600 shadow-xs"
                              : "border-transparent text-slate-450 hover:text-emerald-500 hover:bg-emerald-50/50"
                          }`}
                          title={isMastered ? "Mark as learning" : "Mark as mastered"}
                        >
                          <CheckCircle className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="text-center py-6">
                      <h4 className="text-xl font-extrabold text-slate-800 tracking-tight">{card.word}</h4>
                      {card.translation && (
                        <p className="text-xs text-slate-655 mt-2 font-semibold italic">"{card.translation}"</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[9px] uppercase font-extrabold text-slate-450 tracking-wider">
                      <span className="flex items-center gap-1">
                        <RotateCw className="h-3.5 w-3.5 text-slate-400 animate-pulse" /> Tap to Flip
                      </span>
                      <span>{card.status}</span>
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 p-6 flex flex-col justify-between bg-white border border-card-border shadow-md rounded-3xl z-10">
                    
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-extrabold text-slate-405 uppercase tracking-widest">Definition & usage</span>
                      
                      <div className="flex items-center gap-1 action-btn">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleStartEdit(card); }}
                          className="text-slate-450 hover:text-primary hover:bg-slate-100 p-1.5 rounded-lg transition-all"
                          title="Edit Card"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); handleDeleteCard(card.id); }}
                          className="text-slate-450 hover:text-rose-500 hover:bg-slate-100 p-1.5 rounded-lg transition-all"
                          title="Delete Card"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 flex-1 justify-center">
                      <p className="text-xs font-semibold text-slate-700 leading-relaxed font-medium">
                        {card.definition || "No definition specified."}
                      </p>
                      {card.example && (
                        <p className="text-[11px] text-primary leading-relaxed italic font-semibold">
                          e.g. "{card.example}"
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[9px] uppercase font-bold text-slate-450 tracking-wider pt-2 border-t border-card-border">
                      <span className="flex items-center gap-1"><RotateCw className="h-3.5 w-3.5 text-slate-400" /> Tap to Flip</span>
                      <span>Done</span>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Add Custom Word Card Builder (CRUD: Create) */}
      {isCreatorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setIsCreatorOpen(false)}
          />

          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-card-border shadow-2xl p-6 md:p-8 flex flex-col gap-6 overflow-hidden z-10 glass-panel">
            <div className="flex items-center justify-between border-b border-card-border/50 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <BookMarked className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800 tracking-tight">Add Custom Word</h2>
                  <p className="text-xs text-slate-500">Save a new English vocabulary word manually</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleCreateCard} className="flex flex-col gap-4.5">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Word (English)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ephemeral"
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Translation (Indonesian)</label>
                  <input
                    type="text"
                    placeholder="e.g. Singkat / Fana"
                    value={newTranslation}
                    onChange={(e) => setNewTranslation(e.target.value)}
                    className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">CEFR level</label>
                  <select
                    value={newLevel}
                    onChange={(e) => setNewLevel(e.target.value as CEFRLevel)}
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
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Definition (English)</label>
                <textarea
                  placeholder="e.g. Lasting for a very short time."
                  value={newDefinition}
                  rows={2}
                  onChange={(e) => setNewDefinition(e.target.value)}
                  className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Example Sentence (English)</label>
                <input
                  type="text"
                  placeholder="e.g. The beauty of cherry blossoms is ephemeral."
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-card-border/50 pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatorOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-card-border text-slate-650 hover:text-slate-800 text-xs font-semibold cursor-pointer hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md shadow-primary/10 cursor-pointer"
                >
                  Save Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Edit Existing Flashcard (CRUD: Update) */}
      {editingCardId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-950/30 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setEditingCardId(null)}
          />

          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-card-border shadow-2xl p-6 md:p-8 flex flex-col gap-6 overflow-hidden z-10 glass-panel">
            <div className="flex items-center justify-between border-b border-card-border/50 pb-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Edit3 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800 tracking-tight">Edit Word Details</h2>
                  <p className="text-xs text-slate-500">Modify vocabulary details and notes</p>
                </div>
              </div>
              <button 
                onClick={() => setEditingCardId(null)}
                className="text-slate-500 hover:text-slate-800 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="flex flex-col gap-4.5">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Word (English)</label>
                  <input
                    type="text"
                    required
                    value={editWord}
                    onChange={(e) => setEditWord(e.target.value)}
                    className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-700">Translation (Indonesian)</label>
                  <input
                    type="text"
                    value={editTranslation}
                    onChange={(e) => setEditTranslation(e.target.value)}
                    className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">CEFR level</label>
                <select
                  value={editLevel}
                  onChange={(e) => setEditLevel(e.target.value as CEFRLevel)}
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

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Definition (English)</label>
                <textarea
                  value={editDefinition}
                  rows={2}
                  onChange={(e) => setEditDefinition(e.target.value)}
                  className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-700">Example Sentence (English)</label>
                <input
                  type="text"
                  value={editExample}
                  onChange={(e) => setEditExample(e.target.value)}
                  className="w-full bg-slate-50 border border-card-border/60 focus:border-primary rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all font-medium"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-card-border/50 pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setEditingCardId(null)}
                  className="px-4 py-2.5 rounded-xl border border-card-border text-slate-655 hover:text-slate-800 hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md shadow-primary/10 cursor-pointer flex items-center gap-1.5"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
