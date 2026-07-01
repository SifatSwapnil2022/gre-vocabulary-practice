import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Award,
  Bookmark,
  ChevronRight,
  ChevronLeft,
  RefreshCw,
  CheckCircle2,
  Lightbulb,
  Check,
  RotateCcw,
  Volume2,
  Printer,
  Edit3,
  BookOpen,
  Heart,
  X,
  ExternalLink,
  ChevronDown,
  BrainCircuit,
  Zap,
  Info,
  Layers,
  HelpCircle,
  Sparkles,
  Send,
  Star,
  CheckCircle,
  FileText
} from "lucide-react";
import { allVocabWords, getWordsByGroup, getGroupsList } from "./data/vocabData";
import { VocabWord } from "./data/types";

type StudyMode = "workspace" | "flashcards" | "quiz" | "cheat-sheet";

export default function App() {
  // Persistence state keys
  const [masteredWords, setMasteredWords] = useState<string[]>(() => {
    const saved = localStorage.getItem("gre_vocab_mastered");
    return saved ? JSON.parse(saved) : [];
  });

  const [learningWords, setLearningWords] = useState<string[]>(() => {
    const saved = localStorage.getItem("gre_vocab_learning");
    return saved ? JSON.parse(saved) : [];
  });

  const [bookmarkedWords, setBookmarkedWords] = useState<string[]>(() => {
    const saved = localStorage.getItem("gre_vocab_bookmarked");
    return saved ? JSON.parse(saved) : [];
  });

  const [customMnemonics, setCustomMnemonics] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("gre_vocab_custom_mnemonics");
    return saved ? JSON.parse(saved) : {};
  });

  // Current active mode & vocabulary group selectors
  const [activeMode, setActiveMode] = useState<StudyMode>("workspace");
  const [selectedGroup, setSelectedGroup] = useState<number | "All">(1);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "Mastered" | "Learning" | "Bookmarked">("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Words list based on selected group
  const wordsInSelectedGroup = useMemo(() => {
    if (selectedGroup === "All") {
      return allVocabWords;
    }
    return getWordsByGroup(selectedGroup);
  }, [selectedGroup]);

  // Selected word
  const [selectedWord, setSelectedWord] = useState<VocabWord>(wordsInSelectedGroup[0] || allVocabWords[0]);

  // If selected group changes, reset the selected word to the first word in that group
  useEffect(() => {
    if (wordsInSelectedGroup.length > 0) {
      // Keep selected word if it's still in the current pool, else select first
      const exists = wordsInSelectedGroup.some(w => w.word === selectedWord.word);
      if (!exists) {
        setSelectedWord(wordsInSelectedGroup[0]);
      }
    }
  }, [selectedGroup, wordsInSelectedGroup]);

  // Custom mnemonic editing fields (client-side override)
  const [isEditingMnemonic, setIsEditingMnemonic] = useState(false);
  const [editedMnemonicText, setEditedMnemonicText] = useState("");

  // Flashcards state
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFlashcardHint, setShowFlashcardHint] = useState(false);

  // Quiz state
  const [quizScore, setQuizScore] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<Array<{
    word: VocabWord;
    options: string[];
    type: "mnemonic" | "definition" | "synonym";
    correctOption: string;
  }>>([]);

  // TTS audio state
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Health and connection check state for the Express Gemini API server
  const [apiHealth, setApiHealth] = useState<{ status: string; apiKeyConfigured: boolean } | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  // AI Feature 1: Mnemonic generator states
  const [aiMnemonicLoading, setAiMnemonicLoading] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("General");
  const [aiMnemonicResult, setAiMnemonicResult] = useState<{
    mnemonicDevice: string;
    vividScene: string;
    interestStory: string;
    visualPrompt: string;
    quickTip: string;
  } | null>(null);
  const [aiMnemonicError, setAiMnemonicError] = useState<string | null>(null);

  // AI Feature 2: Sentence Lab states
  const [aiSentenceLoading, setAiSentenceLoading] = useState(false);
  const [sentenceLabContext, setSentenceLabContext] = useState("Academic Essay");
  const [aiSentenceResult, setAiSentenceResult] = useState<{
    sentences: Array<{ sentence: string; explanation: string }>;
  } | null>(null);
  const [aiSentenceError, setAiSentenceError] = useState<string | null>(null);

  // AI Feature 3: Practice Arena states
  const [practiceSentence, setPracticeSentence] = useState("");
  const [aiPracticeLoading, setAiPracticeLoading] = useState(false);
  const [aiPracticeResult, setAiPracticeResult] = useState<{
    isCorrect: boolean;
    verdict: string;
    explanation: string;
    suggestion: string;
    sophisticationScore: number;
  } | null>(null);
  const [aiPracticeError, setAiPracticeError] = useState<string | null>(null);

  // Synchronize collections with LocalStorage
  useEffect(() => {
    localStorage.setItem("gre_vocab_mastered", JSON.stringify(masteredWords));
  }, [masteredWords]);

  useEffect(() => {
    localStorage.setItem("gre_vocab_learning", JSON.stringify(learningWords));
  }, [learningWords]);

  useEffect(() => {
    localStorage.setItem("gre_vocab_bookmarked", JSON.stringify(bookmarkedWords));
  }, [bookmarkedWords]);

  useEffect(() => {
    localStorage.setItem("gre_vocab_custom_mnemonics", JSON.stringify(customMnemonics));
  }, [customMnemonics]);

  // Check backend server health on mount
  useEffect(() => {
    checkApiHealth();
  }, []);

  const checkApiHealth = async () => {
    setCheckingHealth(true);
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setApiHealth(data);
    } catch (e) {
      console.error("Backend health check failed:", e);
      setApiHealth({ status: "offline", apiKeyConfigured: false });
    } finally {
      setCheckingHealth(false);
    }
  };

  // Reset AI results when switching words
  const handleSelectWord = (word: VocabWord) => {
    setSelectedWord(word);
    setIsEditingMnemonic(false);
    setEditedMnemonicText(customMnemonics[word.word] || word.mnemonic);
    // Reset any active AI outputs
    setAiMnemonicResult(null);
    setAiMnemonicError(null);
    setAiSentenceResult(null);
    setAiSentenceError(null);
    setAiPracticeResult(null);
    setAiPracticeError(null);
    setPracticeSentence("");
  };

  // Text-To-Speech engine
  const speakWord = (wordText: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(wordText);
      utterance.rate = 0.85;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("TTS audio is not supported in this browser environment.");
    }
  };

  // Status Toggles
  const toggleMastered = (word: string) => {
    if (masteredWords.includes(word)) {
      setMasteredWords(prev => prev.filter(w => w !== word));
    } else {
      setMasteredWords(prev => [...prev, word]);
      setLearningWords(prev => prev.filter(w => w !== word));
    }
  };

  const toggleLearning = (word: string) => {
    if (learningWords.includes(word)) {
      setLearningWords(prev => prev.filter(w => w !== word));
    } else {
      setLearningWords(prev => [...prev, word]);
      setMasteredWords(prev => prev.filter(w => w !== word));
    }
  };

  const toggleBookmarked = (word: string) => {
    if (bookmarkedWords.includes(word)) {
      setBookmarkedWords(prev => prev.filter(w => w !== word));
    } else {
      setBookmarkedWords(prev => [...prev, word]);
    }
  };

  // Filter word list
  const filteredWords = useMemo(() => {
    return wordsInSelectedGroup.filter((w) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        w.word.toLowerCase().includes(query) ||
        w.definition.toLowerCase().includes(query) ||
        w.keyConcept.toLowerCase().includes(query) ||
        w.synonyms.some(s => s.toLowerCase().includes(query)) ||
        w.antonyms.some(a => a.toLowerCase().includes(query)) ||
        (customMnemonics[w.word] || w.mnemonic).toLowerCase().includes(query);

      const matchesCategory = selectedCategory === "All" || w.category === selectedCategory;

      let matchesStatus = true;
      if (statusFilter === "Mastered") {
        matchesStatus = masteredWords.includes(w.word);
      } else if (statusFilter === "Learning") {
        matchesStatus = learningWords.includes(w.word);
      } else if (statusFilter === "Bookmarked") {
        matchesStatus = bookmarkedWords.includes(w.word);
      }

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [wordsInSelectedGroup, searchQuery, selectedCategory, statusFilter, masteredWords, learningWords, bookmarkedWords, customMnemonics]);

  // Flashcards slider navigation
  const handleNextCard = () => {
    if (filteredWords.length === 0) return;
    setIsFlipped(false);
    setShowFlashcardHint(false);
    setFlashcardIndex(prev => (prev + 1) % filteredWords.length);
  };

  const handlePrevCard = () => {
    if (filteredWords.length === 0) return;
    setIsFlipped(false);
    setShowFlashcardHint(false);
    setFlashcardIndex(prev => (prev - 1 + filteredWords.length) % filteredWords.length);
  };

  // Keyboard controls for Flashcards mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeMode !== "flashcards") return;
      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped(prev => !prev);
      } else if (e.code === "ArrowRight") {
        handleNextCard();
      } else if (e.code === "ArrowLeft") {
        handlePrevCard();
      } else if (e.code === "KeyM") {
        const activeWord = filteredWords[flashcardIndex];
        if (activeWord) toggleMastered(activeWord.word);
      } else if (e.code === "KeyB") {
        const activeWord = filteredWords[flashcardIndex];
        if (activeWord) toggleBookmarked(activeWord.word);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeMode, flashcardIndex, filteredWords]);

  // Generate a randomized multiple choice quiz
  const startQuiz = () => {
    const pool = filteredWords.length >= 4 ? filteredWords : wordsInSelectedGroup.length >= 4 ? wordsInSelectedGroup : allVocabWords;
    const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 10);

    const questions = shuffled.map((word) => {
      const distractors = allVocabWords
        .filter(w => w.word !== word.word)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(w => w.word);

      const options = [word.word, ...distractors].sort(() => 0.5 - Math.random());
      const quizTypes: Array<"mnemonic" | "definition" | "synonym"> = ["mnemonic", "definition", "synonym"];
      const chosenType = quizTypes[Math.floor(Math.random() * quizTypes.length)];

      return {
        word,
        options,
        type: chosenType,
        correctOption: word.word
      };
    });

    setQuizQuestions(questions);
    setQuizIndex(0);
    setQuizScore(0);
    setSelectedQuizOption(null);
    setIsAnswered(false);
    setQuizFinished(false);
    setActiveMode("quiz");
  };

  const handleQuizAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedQuizOption(option);
    setIsAnswered(true);
    if (option === quizQuestions[quizIndex].correctOption) {
      setQuizScore(prev => prev + 1);
    }
  };

  const nextQuizQuestion = () => {
    if (quizIndex + 1 < quizQuestions.length) {
      setQuizIndex(prev => prev + 1);
      setSelectedQuizOption(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  // Client Custom Mnemonic Save
  const saveCustomMnemonic = () => {
    setCustomMnemonics(prev => ({
      ...prev,
      [selectedWord.word]: editedMnemonicText
    }));
    setIsEditingMnemonic(false);
  };

  const resetMnemonicToDefault = () => {
    const updated = { ...customMnemonics };
    delete updated[selectedWord.word];
    setCustomMnemonics(updated);
    setEditedMnemonicText(selectedWord.mnemonic);
    setIsEditingMnemonic(false);
  };

  // Call AI Endpoint 1: Custom Mnemonics
  const generateAiMnemonic = async () => {
    setAiMnemonicLoading(true);
    setAiMnemonicError(null);
    setAiMnemonicResult(null);

    try {
      const response = await fetch("/api/ai/mnemonic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          word: selectedWord.word,
          definition: selectedWord.definition,
          keyConcept: selectedWord.keyConcept,
          interest: selectedInterest
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to trigger Gemini API server.");
      }

      const result = await response.json();
      setAiMnemonicResult(result);
    } catch (err: any) {
      console.error(err);
      setAiMnemonicError(err.message || "An unexpected error occurred connecting to the backend service.");
    } finally {
      setAiMnemonicLoading(false);
    }
  };

  // Call AI Endpoint 2: Contextual Sentences
  const generateAiSentences = async () => {
    setAiSentenceLoading(true);
    setAiSentenceError(null);
    setAiSentenceResult(null);

    try {
      const response = await fetch("/api/ai/sentence", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          word: selectedWord.word,
          definition: selectedWord.definition,
          context: sentenceLabContext
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to contact sentence generator.");
      }

      const result = await response.json();
      setAiSentenceResult(result);
    } catch (err: any) {
      console.error(err);
      setAiSentenceError(err.message || "Could not retrieve sentences from Gemini server.");
    } finally {
      setAiSentenceLoading(false);
    }
  };

  // Call AI Endpoint 3: Sentence Feedback
  const submitPracticeSentence = async () => {
    if (!practiceSentence.trim()) return;
    setAiPracticeLoading(true);
    setAiPracticeError(null);
    setAiPracticeResult(null);

    try {
      const response = await fetch("/api/ai/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          word: selectedWord.word,
          definition: selectedWord.definition,
          userSentence: practiceSentence
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to analyze practice statement.");
      }

      const result = await response.json();
      setAiPracticeResult(result);
    } catch (err: any) {
      console.error(err);
      setAiPracticeError(err.message || "Could not connect to AI feedback module.");
    } finally {
      setAiPracticeLoading(false);
    }
  };

  // Overall Statistics for UI Display
  const currentStats = useMemo(() => {
    const total = allVocabWords.length;
    const mastered = masteredWords.length;
    const learning = learningWords.length;
    const bookmarked = bookmarkedWords.length;
    const unstarted = total - mastered - learning;

    const groupTotal = wordsInSelectedGroup.length;
    const groupMastered = wordsInSelectedGroup.filter(w => masteredWords.includes(w.word)).length;
    const groupLearning = wordsInSelectedGroup.filter(w => learningWords.includes(w.word)).length;
    const groupBookmarked = wordsInSelectedGroup.filter(w => bookmarkedWords.includes(w.word)).length;

    return {
      global: {
        total,
        mastered,
        learning,
        bookmarked,
        unstarted,
        masteredPct: Math.round((mastered / total) * 100) || 0,
        learningPct: Math.round((learning / total) * 100) || 0
      },
      currentGroup: {
        total: groupTotal,
        mastered: groupMastered,
        learning: groupLearning,
        bookmarked: groupBookmarked,
        masteredPct: Math.round((groupMastered / groupTotal) * 100) || 0
      }
    };
  }, [masteredWords, learningWords, bookmarkedWords, wordsInSelectedGroup]);

  return (
    <div id="master_app_wrapper" className="min-h-screen bg-[#FDFDFD] text-zinc-900 font-sans antialiased selection:bg-zinc-200 selection:text-zinc-900">
      
      {/* Top Banner Status */}
      <div id="ai_status_strip" className="border-b border-zinc-100 bg-zinc-50 px-4 py-2 flex items-center justify-between text-xs font-mono text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-zinc-600"></span>
          </span>
          <span>SYSTEM: GRE 25-GROUP COGNITIVE PLATFORM</span>
        </div>
        <div className="flex items-center gap-2">
          {checkingHealth ? (
            <span className="text-zinc-400">Verifying AI link...</span>
          ) : apiHealth?.status === "offline" ? (
            <span className="text-rose-500">Offline mode (AI keys not loaded)</span>
          ) : apiHealth?.apiKeyConfigured ? (
            <span className="text-emerald-600 font-semibold flex items-center gap-1">
              <Sparkles className="h-3 w-3 inline" /> Server AI Ready
            </span>
          ) : (
            <span className="text-amber-600">AI Key missing (local only)</span>
          )}
          <button type="button" onClick={checkApiHealth} aria-label="Refresh API health" className="hover:text-zinc-800 transition-colors">
            <RefreshCw className="h-3 w-3 inline ml-1" />
          </button>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm shadow-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* Brand Title */}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 text-white shadow-sm ring-1 ring-zinc-950">
                <BrainCircuit className="h-6 w-6 text-zinc-100" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-zinc-950 font-sans">
                  GRE Vocab Master
                </h1>
                <p className="text-xs text-zinc-500 font-mono">
                  Advanced 25-Group AI Study Deck
                </p>
              </div>
            </div>

            {/* Navigation Tab Actions */}
            <nav className="flex items-center space-x-1 rounded-2xl bg-zinc-100 p-1">
              <button
                onClick={() => { setActiveMode("workspace"); setIsFlipped(false); }}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  activeMode === "workspace"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50"
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>Study Lab</span>
              </button>
              
              <button
                onClick={() => { setActiveMode("flashcards"); setFlashcardIndex(0); setIsFlipped(false); }}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  activeMode === "flashcards"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50"
                }`}
              >
                <Layers className="h-4 w-4" />
                <span>Flashcards</span>
              </button>

              <button
                onClick={startQuiz}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  activeMode === "quiz"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50"
                }`}
              >
                <Zap className="h-4 w-4" />
                <span>Adaptive Quiz</span>
              </button>

              <button
                onClick={() => { setActiveMode("cheat-sheet"); setIsFlipped(false); }}
                className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                  activeMode === "cheat-sheet"
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-50"
                }`}
              >
                <Printer className="h-4 w-4" />
                <span>Print Guide</span>
              </button>
            </nav>

          </div>
        </div>
      </header>

      {/* Global Performance Dashboard banner */}
      <section className="bg-white border-b border-zinc-200 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            
            {/* Global Mastery progress */}
            <div className="rounded-2xl border border-zinc-200 p-4 bg-[#FAFAFA]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Overall Mastered</span>
                <span className="text-xs font-bold text-emerald-600">{currentStats.global.masteredPct}%</span>
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold tracking-tight text-zinc-950 font-mono">{currentStats.global.mastered}</span>
                <span className="text-xs text-zinc-400 font-mono">/ {currentStats.global.total} words</span>
              </div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-zinc-200/60 overflow-hidden">
                <div className="h-full bg-zinc-900 rounded-full transition-all duration-500" style={{ width: `${currentStats.global.masteredPct}%` }} />
              </div>
            </div>

            {/* Current Group stats */}
            <div className="rounded-2xl border border-zinc-200 p-4 bg-[#FAFAFA]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Active Group</span>
                <span className="text-xs font-bold text-zinc-800">
                  {selectedGroup === "All" ? "All Groups" : `Group ${selectedGroup}`}
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold tracking-tight text-zinc-950 font-mono">
                  {currentStats.currentGroup.total}
                </span>
                <span className="text-xs text-zinc-400 font-mono">loaded vocabularies</span>
              </div>
              <div className="mt-3 text-xs text-zinc-500 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-zinc-400 inline-block" />
                <span>Group Mastery: <strong className="text-zinc-800 font-mono">{currentStats.currentGroup.masteredPct}%</strong></span>
              </div>
            </div>

            {/* Words in Learning state */}
            <div className="rounded-2xl border border-zinc-200 p-4 bg-[#FAFAFA]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Currently Learning</span>
                <span className="text-xs font-bold text-amber-600">{currentStats.global.learningPct}%</span>
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold tracking-tight text-zinc-950 font-mono">{currentStats.global.learning}</span>
                <span className="text-xs text-zinc-400 font-mono">words catalogued</span>
              </div>
              <div className="mt-3 h-1.5 w-full rounded-full bg-zinc-200/60 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: `${currentStats.global.learningPct}%` }} />
              </div>
            </div>

            {/* Saved Bookmarks */}
            <div className="rounded-2xl border border-zinc-200 p-4 bg-[#FAFAFA]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Bookmarked Pin</span>
                <Heart className="h-4 w-4 text-zinc-800 fill-zinc-950" />
              </div>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold tracking-tight text-zinc-950 font-mono">{currentStats.global.bookmarked}</span>
                <span className="text-xs text-zinc-400 font-mono">starred terms</span>
              </div>
              <div className="mt-3 text-xs text-zinc-500 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                <span>Flagged for rapid retrieval</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Workspace Frame */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* VIEW 1: ACTIVE ANALYTICAL WORKSPACE */}
        {activeMode === "workspace" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            
            {/* LEFT SECTION: SELECTORS, FILTERS AND WORD LIST */}
            <div className="space-y-6 lg:col-span-5">
              
              {/* Group & Search Filters Card */}
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs space-y-5">
                
                {/* 25 Groups Selection Box */}
                <div className="space-y-2">
                  <label htmlFor="group-select" className="text-xs font-bold text-zinc-500 uppercase tracking-wider font-mono flex items-center justify-between">
                    <span>SELECT GRE VOCAB GROUP</span>
                    <span className="text-zinc-400 normal-case font-normal">(Groups 1 to 25 available)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="group-select"
                      value={selectedGroup}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedGroup(val === "All" ? "All" : parseInt(val));
                      }}
                      className="w-full appearance-none rounded-2xl border border-zinc-200 bg-white py-3 px-4 text-sm font-semibold focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 transition-all cursor-pointer"
                    >
                      <option value="All">All Groups (Combined View)</option>
                      {getGroupsList().map((num) => (
                        <option key={num} value={num}>
                          Group {num} ({getWordsByGroup(num).length} high-yield words)
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-3.5 h-4 w-4 text-zinc-400 pointer-events-none" />
                  </div>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute top-3.5 left-4 h-4 w-4 text-zinc-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search word, syn, ant, or memory code..."
                    className="w-full rounded-2xl border border-zinc-200 py-3 pr-4 pl-11 text-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 transition-all placeholder:text-zinc-400"
                  />
                  {searchQuery && (
                   <button
  onClick={() => setSearchQuery("")}
  className="absolute right-4 top-3.5 text-zinc-400 hover:text-zinc-600"
  aria-label="Clear search"
  title="Clear search"
>
  <X className="h-4 w-4" />
</button>
                  )}
                </div>

                {/* Sub-Category Tag Selector */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider font-mono">Aesthetic / Semantic Tag</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "Personality & Behavior", "Quantity & Structure", "Intellect & Expression", "General"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                          selectedCategory === cat
                            ? "bg-zinc-950 text-white shadow-xs"
                            : "bg-zinc-50 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
                        }`}
                      >
                        {cat === "All" ? "All Tags" : cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Master Status Filtration Bar */}
                <div className="grid grid-cols-4 gap-1 pt-3 border-t border-zinc-100">
                  {(["All", "Mastered", "Learning", "Bookmarked"] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setStatusFilter(status)}
                      className={`rounded-xl py-2 text-center text-xs font-semibold transition-all ${
                        statusFilter === status
                          ? "bg-zinc-100 text-zinc-950 font-bold"
                          : "text-zinc-400 hover:text-zinc-800 hover:bg-zinc-50"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

              </div>

              {/* Scrollable word list catalog */}
              <div className="rounded-3xl border border-zinc-200 bg-white shadow-xs overflow-hidden">
                <div className="bg-zinc-50/50 px-6 py-4 border-b border-zinc-200/60 flex justify-between items-center">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-mono">
                    Vocabulary Index ({filteredWords.length})
                  </span>
                  {(searchQuery || selectedCategory !== "All" || statusFilter !== "All") && (
                    <button
                      onClick={() => { setSearchQuery(""); setSelectedCategory("All"); setStatusFilter("All"); }}
                      className="text-xs text-zinc-500 hover:text-zinc-950 underline underline-offset-2 font-semibold"
                    >
                      Reset filters
                    </button>
                  )}
                </div>

                <div className="divide-y divide-zinc-100 max-h-[600px] overflow-y-auto custom-scrollbar">
                  {filteredWords.length === 0 ? (
                    <div className="p-16 text-center text-zinc-400">
                      <HelpCircle className="h-10 w-10 mx-auto text-zinc-300 stroke-1 mb-2" />
                      <p className="text-sm font-semibold text-zinc-600">No words match these parameters</p>
                      <p className="text-xs mt-1 text-zinc-400">Try switching groups or clearing search keywords.</p>
                    </div>
                  ) : (
                    filteredWords.map((item) => {
                      const isWordMastered = masteredWords.includes(item.word);
                      const isWordLearning = learningWords.includes(item.word);
                      const isWordBookmarked = bookmarkedWords.includes(item.word);
                      const isSelected = selectedWord.word === item.word;

                      return (
                        <div
                          key={item.word}
                          onClick={() => handleSelectWord(item)}
                          className={`group flex items-center justify-between px-6 py-4 cursor-pointer transition-all ${
                            isSelected ? "bg-zinc-50" : "hover:bg-zinc-50/45"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-sm font-bold tracking-tight ${isSelected ? "text-zinc-950" : "text-zinc-800"}`}>
                                {item.word}
                              </span>
                              <span className="text-[10px] font-mono text-zinc-400">
                                {item.pronunciation}
                              </span>
                              <span className="text-[10px] bg-zinc-100 text-zinc-400 font-mono px-1 rounded">
                                G{item.groupId}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 line-clamp-1 italic">
                              {item.keyConcept}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                              {isWordMastered && <span className="h-2 w-2 rounded-full bg-emerald-500" title="Mastered" />}
                              {isWordLearning && <span className="h-2 w-2 rounded-full bg-amber-500" title="Learning" />}
                              {isWordBookmarked && <span className="h-2 w-2 rounded-full bg-rose-500" title="Bookmarked" />}
                            </div>
                            <ChevronRight className={`h-4 w-4 text-zinc-300 group-hover:text-zinc-500 transition-all ${
                              isSelected ? "transform translate-x-1 text-zinc-900 font-bold" : ""
                            }`} />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </div>

            {/* RIGHT SECTION: CORE WORD PROFILE & ADVANCED AI MODULES */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {selectedWord ? (
                  <motion.div
                    key={selectedWord.word}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.15 }}
                    className="space-y-6"
                  >
                    
                    {/* Primary Word Card */}
                    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs space-y-6">
                      
                      {/* Top Action Row */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-4">
                        <span className="inline-flex items-center rounded-xl bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-700 uppercase tracking-widest font-mono">
                          {selectedWord.category}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleBookmarked(selectedWord.word)}
                            className={`rounded-2xl border p-3 transition-all ${
                              bookmarkedWords.includes(selectedWord.word)
                                ? "bg-zinc-950 border-zinc-950 text-white shadow-xs"
                                : "bg-white border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:border-zinc-300"
                            }`}
                            title="Bookmark word"
                          >
                            <Bookmark className={`h-4 w-4 ${bookmarkedWords.includes(selectedWord.word) ? "fill-white" : ""}`} />
                          </button>

                          <button
                            onClick={() => speakWord(selectedWord.word)}
                            className={`rounded-2xl border p-3 transition-all ${
                              isSpeaking
                                ? "bg-zinc-100 border-zinc-400 text-zinc-950 shadow-inner"
                                : "bg-white border-zinc-200 text-zinc-400 hover:text-zinc-900 hover:border-zinc-300"
                            }`}
                            title="Hear Pronunciation"
                          >
                            <Volume2 className={`h-4 w-4 ${isSpeaking ? "animate-pulse" : ""}`} />
                          </button>
                        </div>
                      </div>

                      {/* Accent Title and Phonetics */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                        <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 font-sans">
                          {selectedWord.word}
                        </h2>
                        <span className="text-sm font-mono text-zinc-400 mt-1 sm:mt-0 bg-zinc-50 px-2.5 py-0.5 rounded-lg border border-zinc-100">
                          {selectedWord.pronunciation}
                        </span>
                      </div>

                      {/* Literal Definition Area */}
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Literal Meaning</span>
                        <p className="text-base text-zinc-800 leading-relaxed font-sans font-medium">
                          {selectedWord.definition}
                        </p>
                      </div>

                      {/* Interactive Learning Status Changers */}
                      <div className="pt-4 border-t border-zinc-100 flex flex-wrap gap-3">
                        <button
                          onClick={() => toggleLearning(selectedWord.word)}
                          className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold transition-all ${
                            learningWords.includes(selectedWord.word)
                              ? "bg-amber-100/80 border border-amber-200 text-amber-900 shadow-sm"
                              : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                          }`}
                        >
                          <span className={`h-2.5 w-2.5 rounded-full ${learningWords.includes(selectedWord.word) ? "bg-amber-500 animate-pulse" : "bg-zinc-300"}`} />
                          <span>{learningWords.includes(selectedWord.word) ? "Status: Learning" : "Mark as Learning"}</span>
                        </button>

                        <button
                          onClick={() => toggleMastered(selectedWord.word)}
                          className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-xs font-bold transition-all ${
                            masteredWords.includes(selectedWord.word)
                              ? "bg-zinc-900 border border-zinc-900 text-white shadow-xs"
                              : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                          }`}
                        >
                          <Check className={`h-4 w-4 ${masteredWords.includes(selectedWord.word) ? "text-white stroke-[3]" : "text-zinc-400"}`} />
                          <span>{masteredWords.includes(selectedWord.word) ? "Status: Mastered!" : "Mark as Mastered"}</span>
                        </button>
                      </div>

                    </div>

                    {/* Mnemonic and custom notebook interface */}
                    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-zinc-900">
                          <Lightbulb className="h-5 w-5 text-amber-500 fill-amber-100" />
                          <h3 className="text-xs font-bold uppercase tracking-widest font-mono">
                            Mnemonic Device & Memory Trigger
                          </h3>
                        </div>
                        <button
                          onClick={() => {
                            if (!isEditingMnemonic) {
                              setEditedMnemonicText(customMnemonics[selectedWord.word] || selectedWord.mnemonic);
                            }
                            setIsEditingMnemonic(!isEditingMnemonic);
                          }}
                          className="flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-950 font-semibold transition-colors"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>{isEditingMnemonic ? "Cancel" : "Edit Trigger"}</span>
                        </button>
                      </div>

                      {isEditingMnemonic ? (
                        <div className="space-y-3">
                          <textarea
                            value={editedMnemonicText}
                            onChange={(e) => setEditedMnemonicText(e.target.value)}
                            rows={3}
                            className="w-full rounded-2xl border border-zinc-200 p-4 text-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 font-sans"
                            placeholder="Write your custom study card or trigger phrase here..."
                          />
                          <div className="flex justify-between items-center">
                            <button
                              onClick={resetMnemonicToDefault}
                              className="text-xs text-rose-500 hover:text-rose-700 underline font-medium"
                            >
                              Reset to default
                            </button>
                            <button
                              onClick={saveCustomMnemonic}
                              className="rounded-xl bg-zinc-950 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
                            >
                              Save Notebook
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-2xl bg-amber-50/25 border border-amber-200/60 p-4">
                          <p className="text-sm text-amber-950 font-medium leading-relaxed italic">
                            &ldquo;{customMnemonics[selectedWord.word] || selectedWord.mnemonic}&rdquo;
                          </p>
                          {customMnemonics[selectedWord.word] && (
                            <span className="mt-2 inline-block text-[10px] font-mono font-bold tracking-widest text-amber-800 uppercase">
                              ★ USER OVERRIDE SAVED IN LOCAL STORAGE
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Mnemonic Illustration if exists in database */}
                    {selectedWord.image && (
                      <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs space-y-3">
                        <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">Visual Memory Graphic</h4>
                        <div className="relative overflow-hidden rounded-2xl border border-zinc-100 bg-zinc-50 p-3 text-center">
                          <img
                            src={selectedWord.image}
                            alt={`${selectedWord.word} visual layout`}
                            className="mx-auto max-h-72 w-auto object-contain rounded-xl shadow-xs"
                            referrerPolicy="no-referrer"
                          />
                          <p className="text-[10px] text-zinc-400 italic mt-2.5">
                            Standard flash card mnemonic image for <strong>{selectedWord.word}</strong>.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* AI INTERACTIVE HARNESS HUB */}
                    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs space-y-6">
                      <div className="flex items-center gap-2 border-b border-zinc-100 pb-3">
                        <Sparkles className="h-5 w-5 text-zinc-900 fill-zinc-200" />
                        <h3 className="text-sm font-extrabold uppercase tracking-widest font-mono text-zinc-950">
                          AI STUDY HUB (GEMINI POWERED)
                        </h3>
                      </div>

                      {/* Segment selector */}
                      <div className="grid grid-cols-1 gap-6">
                        
                        {/* 1. Mnemonic Personalizer */}
                        <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50/50 space-y-4">
                          <div>
                            <h4 className="text-xs font-extrabold text-zinc-900 uppercase tracking-wide">1. Personalized Mnemonic Suite</h4>
                            <p className="text-xs text-zinc-500">Generate a custom brain story mapping the word to your field of interest.</p>
                          </div>
                          
                          <div className="flex gap-2 flex-wrap">
                            {["General", "Computer Science", "Medicine & Biology", "Business & Finance", "Fine Arts", "Classical Literature"].map((field) => (
                              <button
                                key={field}
                                onClick={() => setSelectedInterest(field)}
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                  selectedInterest === field
                                    ? "bg-zinc-900 text-white border-zinc-900"
                                    : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
                                }`}
                              >
                                {field}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={generateAiMnemonic}
                            disabled={aiMnemonicLoading}
                            className="w-full rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white hover:bg-zinc-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                          >
                            {aiMnemonicLoading ? (
                              <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                <span>Drafting memory anchors...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="h-4 w-4" />
                                <span>Generate Custom Story Mnemonic</span>
                              </>
                            )}
                          </button>

                          {aiMnemonicError && (
                            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-800 text-xs rounded-xl">
                              {aiMnemonicError}
                            </div>
                          )}

                          {aiMnemonicResult && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="p-4 bg-white border border-zinc-200 rounded-xl space-y-3 text-xs leading-relaxed"
                            >
                              <div>
                                <span className="font-bold text-[10px] text-zinc-400 uppercase tracking-wider block">🧠 Catchy Play-on-words:</span>
                                <p className="text-zinc-900 font-semibold italic">"{aiMnemonicResult.mnemonicDevice}"</p>
                              </div>
                              <div>
                                <span className="font-bold text-[10px] text-zinc-400 uppercase tracking-wider block">🖼️ Vivid Mental Scene:</span>
                                <p className="text-zinc-700">{aiMnemonicResult.vividScene}</p>
                              </div>
                              <div>
                                <span className="font-bold text-[10px] text-zinc-400 uppercase tracking-wider block">📖 Personal Relevance Story ({selectedInterest}):</span>
                                <p className="text-zinc-700">{aiMnemonicResult.interestStory}</p>
                              </div>
                              <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-100">
                                <span className="font-bold text-[10px] text-zinc-500 uppercase tracking-wider block">💡 High-Yield Exam Tip:</span>
                                <p className="text-zinc-600 italic">"{aiMnemonicResult.quickTip}"</p>
                              </div>
                              <div className="text-[10px] text-zinc-400 bg-stone-50 p-2 rounded border border-zinc-200/50">
                                <span className="font-bold uppercase block text-zinc-500 mb-0.5">🎨 AI Image Generator Prompt:</span>
                                <code>{aiMnemonicResult.visualPrompt}</code>
                              </div>
                            </motion.div>
                          )}
                        </div>

                        {/* 2. Context Sentence Lab */}
                        <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50/50 space-y-4">
                          <div>
                            <h4 className="text-xs font-extrabold text-zinc-900 uppercase tracking-wide">2. Context Sentence Lab</h4>
                            <p className="text-xs text-zinc-500">Draft authentic GRE reading comprehension sentences in a chosen prose register.</p>
                          </div>

                          <div className="flex gap-2 flex-wrap">
                            {["Academic Essay", "Scientific Journal", "Gothic Fiction", "Political Manifesto", "Business Case Study"].map((reg) => (
                              <button
                                key={reg}
                                onClick={() => setSentenceLabContext(reg)}
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                  sentenceLabContext === reg
                                    ? "bg-zinc-900 text-white border-zinc-900"
                                    : "bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400"
                                }`}
                              >
                                {reg}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={generateAiSentences}
                            disabled={aiSentenceLoading}
                            className="w-full rounded-xl bg-zinc-950 py-2.5 text-xs font-bold text-white hover:bg-zinc-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                          >
                            {aiSentenceLoading ? (
                              <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                <span>Weaving complex syntax...</span>
                              </>
                            ) : (
                              <>
                                <FileText className="h-4 w-4" />
                                <span>Generate GRE Context Sentences</span>
                              </>
                            )}
                          </button>

                          {aiSentenceError && (
                            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-800 text-xs rounded-xl">
                              {aiSentenceError}
                            </div>
                          )}

                          {aiSentenceResult && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="p-4 bg-white border border-zinc-200 rounded-xl space-y-3.5 text-xs"
                            >
                              {aiSentenceResult.sentences.map((obj, i) => (
                                <div key={i} className="space-y-1 pb-3 last:pb-0 border-b border-zinc-100 last:border-b-0">
                                  <span className="font-bold text-[10px] text-zinc-400 uppercase tracking-wider block">Example #{i+1}:</span>
                                  <p className="text-zinc-900 font-semibold leading-relaxed">"{obj.sentence}"</p>
                                  <p className="text-zinc-500 italic">{obj.explanation}</p>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </div>

                        {/* 3. Interactive Active Recall Arena */}
                        <div className="p-4 rounded-2xl border border-zinc-100 bg-zinc-50/50 space-y-4">
                          <div>
                            <h4 className="text-xs font-extrabold text-zinc-900 uppercase tracking-wide">3. Practice Recall Arena</h4>
                            <p className="text-xs text-zinc-500">Compose your own sentence using the word and let the AI Verbal Tutor analyze it.</p>
                          </div>

                          <div className="space-y-2">
                            <textarea
                              value={practiceSentence}
                              onChange={(e) => setPracticeSentence(e.target.value)}
                              placeholder={`Type a practice sentence trying to use "${selectedWord.word}" accurately...`}
                              rows={2}
                              className="w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 font-sans"
                            />
                            <button
                              onClick={submitPracticeSentence}
                              disabled={aiPracticeLoading || !practiceSentence.trim()}
                              className="w-full rounded-xl bg-zinc-900 py-2.5 text-xs font-bold text-white hover:bg-zinc-850 disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                              {aiPracticeLoading ? (
                                <>
                                  <RefreshCw className="h-4 w-4 animate-spin" />
                                  <span>Reviewing semantics...</span>
                                </>
                              ) : (
                                <>
                                  <Send className="h-3.5 w-3.5" />
                                  <span>Submit to AI Tutor</span>
                                </>
                              )}
                            </button>
                          </div>

                          {aiPracticeError && (
                            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-800 text-xs rounded-xl">
                              {aiPracticeError}
                            </div>
                          )}

                          {aiPracticeResult && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="p-4 bg-white border border-zinc-200 rounded-xl space-y-3 text-xs"
                            >
                              <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                                <div className="flex items-center gap-1.5 font-bold">
                                  {aiPracticeResult.isCorrect ? (
                                    <span className="text-emerald-600 flex items-center gap-1">
                                      <CheckCircle className="h-4 w-4" /> {aiPracticeResult.verdict}
                                    </span>
                                  ) : (
                                    <span className="text-amber-600 flex items-center gap-1">
                                      <Info className="h-4 w-4" /> {aiPracticeResult.verdict}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="text-[10px] text-zinc-400 font-mono">Sophistication:</span>
                                  <div className="flex">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                      <Star
                                        key={idx}
                                        className={`h-3 w-3 ${
                                          idx < aiPracticeResult.sophisticationScore
                                            ? "text-zinc-900 fill-zinc-900"
                                            : "text-zinc-200"
                                        }`}
                                      />
                                    ))}
                                  </div>
                                </div>
                              </div>
                              
                              <div>
                                <span className="font-bold text-[10px] text-zinc-400 uppercase tracking-wider block">Verbal Tutor Analysis:</span>
                                <p className="text-zinc-700 leading-relaxed mt-0.5">{aiPracticeResult.explanation}</p>
                              </div>

                              <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-100">
                                <span className="font-bold text-[10px] text-zinc-500 uppercase tracking-wider block">Suggested Higher-Yield Rewrite:</span>
                                <p className="text-zinc-900 font-medium italic mt-0.5">"{aiPracticeResult.suggestion}"</p>
                              </div>
                            </motion.div>
                          )}
                        </div>

                      </div>
                    </div>

                    {/* Synonyms & Antonyms Panel (Standard database list mapping) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Synonyms list (5) */}
                      <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs space-y-3">
                        <div className="flex items-center gap-1.5 border-b border-zinc-100 pb-2.5">
                          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-mono">
                            Synonyms (5 Selected)
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedWord.synonyms.map((syn) => (
                            <span
                              key={syn}
                              className="rounded-xl bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 border border-emerald-100 hover:bg-emerald-100/55 transition-all"
                            >
                              {syn}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Antonyms list (5) */}
                      <div className="rounded-3xl border border-zinc-200 bg-white p-5 shadow-xs space-y-3">
                        <div className="flex items-center gap-1.5 border-b border-zinc-100 pb-2.5">
                          <div className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest font-mono">
                            Antonyms (5 Selected)
                          </h4>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedWord.antonyms.map((ant) => (
                            <span
                              key={ant}
                              className="rounded-xl bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800 border border-rose-100 hover:bg-rose-100/55 transition-all"
                            >
                              {ant}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Traditional Sentences Block */}
                    <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xs space-y-3">
                      <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">
                        Primary Dictionary Context Statement
                      </h4>
                      <blockquote className="relative border-l-2 border-zinc-400 pl-4 py-1 italic text-sm text-zinc-600 leading-relaxed font-sans">
                        &ldquo;{selectedWord.example}&rdquo;
                      </blockquote>
                    </div>

                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 p-20 text-center bg-white shadow-xs">
                    <BookOpen className="h-12 w-12 text-zinc-300 mb-3 stroke-1" />
                    <h3 className="text-lg font-bold text-zinc-950">No Vocabulary Selected</h3>
                    <p className="text-sm text-zinc-500 mt-1 max-w-sm">
                      Select any GRE vocabulary card in the scroll list to view its complete definition, mnemonics, syns/ants and unlock AI features.
                    </p>
                  </div>
                )}
              </AnimatePresence>
            </div>

          </div>
        )}

        {/* VIEW 2: FLASHCARDS STUDY DECKS */}
        {activeMode === "flashcards" && (
          <div className="mx-auto max-w-2xl py-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-zinc-200 p-5 shadow-xs">
              <div>
                <h3 className="text-sm font-bold text-zinc-950">Active Flashcards Studio</h3>
                <p className="text-xs text-zinc-500">
                  Showing {filteredWords.length === 0 ? 0 : flashcardIndex + 1} of {filteredWords.length} filtered cards
                </p>
              </div>

              <div className="text-xs text-zinc-500 font-mono">
                ⌨️ Hotkeys: Left/Right to slide, Space to flip, M/B to master/bookmark
              </div>
            </div>

            {filteredWords.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-200 bg-white p-20 text-center shadow-xs">
                <Layers className="h-12 w-12 text-zinc-300 mx-auto mb-3 stroke-1" />
                <h4 className="text-lg font-bold text-zinc-950">No Cards Match Current Parameters</h4>
                <p className="text-sm text-zinc-500 mt-1 mb-6 max-w-md mx-auto">
                  Modify your search filters or change vocabulary groups in the Study Lab to view valid flashcards.
                </p>
                <button
                  onClick={() => { setSearchQuery(""); setSelectedCategory("All"); setStatusFilter("All"); }}
                  className="rounded-2xl bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-zinc-800"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Flashcard Frame */}
                <div 
                  className="relative h-96 w-full cursor-pointer perspective-1000"
                  onClick={() => setIsFlipped(!isFlipped)}
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="relative h-full w-full transform-style-3d shadow-sm rounded-3xl"
                  >
                    
                    {/* FRONT SIDE (Word) */}
                    <div className="absolute inset-0 backface-hidden rounded-3xl border-2 border-zinc-200 bg-white flex flex-col justify-between p-8">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">
                          Group {filteredWords[flashcardIndex].groupId} • {filteredWords[flashcardIndex].category}
                        </span>
                        <div className="flex gap-1.5">
                          {masteredWords.includes(filteredWords[flashcardIndex].word) && (
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          )}
                          {learningWords.includes(filteredWords[flashcardIndex].word) && (
                            <span className="h-2 w-2 rounded-full bg-amber-500" />
                          )}
                          {bookmarkedWords.includes(filteredWords[flashcardIndex].word) && (
                            <span className="h-2 w-2 rounded-full bg-rose-500" />
                          )}
                        </div>
                      </div>

                      <div className="text-center space-y-3">
                        <h2 className="text-4xl font-extrabold tracking-tight text-zinc-950 font-sans">
                          {filteredWords[flashcardIndex].word}
                        </h2>
                        <p className="text-sm font-mono text-zinc-400 italic">
                          {filteredWords[flashcardIndex].pronunciation}
                        </p>
                      </div>

                      <div className="flex justify-between items-center text-xs text-zinc-400">
                        <span>Click card or press Space to reveal meaning</span>
                        <button
  onClick={(e) => {
    e.stopPropagation();
    speakWord(filteredWords[flashcardIndex].word);
  }}
  className="p-2 rounded-xl hover:bg-zinc-100 text-zinc-500"
  aria-label={`Hear pronunciation of ${filteredWords[flashcardIndex].word}`}
  title="Hear pronunciation"
>
  <Volume2 className="h-4 w-4" />
</button>
                      </div>
                    </div>

                    {/* BACK SIDE (Definition, Syns/Ants, Mnemonic) */}
                    <div className="absolute inset-0 backface-hidden rounded-3xl border-2 border-zinc-200 bg-white p-8 flex flex-col justify-between transform rotate-Y-180 overflow-y-auto">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">
                            Meaning & Memory Cue
                          </span>
                          <span className="text-sm font-bold text-zinc-900">{filteredWords[flashcardIndex].word}</span>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Definition</span>
                          <p className="text-sm font-medium text-zinc-800 leading-relaxed">
                            {filteredWords[flashcardIndex].definition}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest font-mono block">Mnemonic Hook</span>
                          <p className="text-xs text-amber-900 bg-amber-50/40 p-2.5 rounded-xl border border-amber-200/50 leading-relaxed italic">
                            &ldquo;{customMnemonics[filteredWords[flashcardIndex].word] || filteredWords[flashcardIndex].mnemonic}&rdquo;
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-1">
                          <div>
                            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest font-mono block mb-1">Synonyms</span>
                            <p className="text-xs text-zinc-600 line-clamp-1">{filteredWords[flashcardIndex].synonyms.slice(0, 3).join(", ")}</p>
                          </div>
                          <div>
                            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest font-mono block mb-1">Antonyms</span>
                            <p className="text-xs text-zinc-600 line-clamp-1">{filteredWords[flashcardIndex].antonyms.slice(0, 3).join(", ")}</p>
                          </div>
                        </div>
                      </div>

                      <div className="text-[10px] text-zinc-400 text-center border-t border-zinc-100 pt-3">
                        Click card or press Space to view front side again
                      </div>
                    </div>

                  </motion.div>
                </div>

                {/* Card navigation console */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleMastered(filteredWords[flashcardIndex].word)}
                      className={`rounded-2xl px-4 py-2 text-xs font-bold transition-all ${
                        masteredWords.includes(filteredWords[flashcardIndex].word)
                          ? "bg-emerald-100 text-emerald-900 border border-emerald-200"
                          : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                      }`}
                    >
                      Mastered
                    </button>
                    <button
                      onClick={() => toggleBookmarked(filteredWords[flashcardIndex].word)}
                      className={`rounded-2xl px-4 py-2 text-xs font-bold transition-all ${
                        bookmarkedWords.includes(filteredWords[flashcardIndex].word)
                          ? "bg-zinc-900 text-white border border-zinc-900"
                          : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                      }`}
                    >
                      Bookmark
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={handlePrevCard}
                      className="rounded-2xl border border-zinc-200 bg-white p-3 hover:bg-zinc-50 transition-colors"
                      aria-label="Previous card"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleNextCard}
                      className="rounded-2xl border border-zinc-200 bg-white p-3 hover:bg-zinc-50 transition-colors"
                      aria-label="Next card"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* VIEW 3: QUIZ ARENA */}
        {activeMode === "quiz" && (
          <div className="mx-auto max-w-xl py-6">
            
            {quizFinished ? (
              <div className="rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-xs space-y-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                  <Award className="h-8 w-8 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-950 font-sans">Active Recall Completed!</h3>
                  <p className="text-sm text-zinc-500 mt-2">
                    You scored <strong className="text-zinc-900 font-mono text-base">{quizScore}</strong> out of <strong className="font-mono text-base">{quizQuestions.length}</strong> points on this vocabulary query.
                  </p>
                </div>

                <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200/50 space-y-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">Performance Feedback</span>
                  <p className="text-sm font-medium text-zinc-700">
                    {quizScore === quizQuestions.length ? "Incredible score! Absolute mastery of these words." : quizScore >= 7 ? "Excellent job! You have built solid mental hooks." : "Keep studying. Focus on active mnemonics and memory stories to strengthen recall."}
                  </p>
                </div>

                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setActiveMode("workspace")}
                    className="rounded-2xl border border-zinc-200 bg-white px-5 py-2.5 text-xs font-bold text-zinc-700 hover:bg-zinc-50"
                  >
                    Back to Study Lab
                  </button>
                  <button
                    onClick={startQuiz}
                    className="rounded-2xl bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white hover:bg-zinc-800"
                  >
                    Retake Quiz
                  </button>
                </div>
              </div>
            ) : quizQuestions.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-zinc-200 bg-white p-20 text-center shadow-xs">
                <Zap className="h-12 w-12 text-zinc-300 mx-auto mb-3 stroke-1" />
                <h4 className="text-lg font-bold text-zinc-950">Quiz Deck Empty</h4>
                <p className="text-sm text-zinc-500 mt-1 mb-6">
                  Ensure you have vocabulary loaded in your select group to run practice evaluations.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Quiz header */}
                <div className="bg-white rounded-2xl border border-zinc-200 p-5 shadow-xs flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Adaptive GRE Quiz</span>
                    <h3 className="text-sm font-extrabold text-zinc-900">
                      Question {quizIndex + 1} of {quizQuestions.length}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-bold bg-zinc-100 text-zinc-800 rounded-lg px-2 py-1">
                    Score: {quizScore}
                  </span>
                </div>

                {/* Question Details */}
                <div className="bg-white rounded-3xl border border-zinc-200 p-6 shadow-xs space-y-6">
                  
                  <div className="space-y-3">
                    <span className="inline-flex items-center rounded-lg bg-zinc-100 px-2.5 py-0.5 text-[10px] font-bold text-zinc-600 uppercase tracking-wider font-mono">
                      Identify word by {quizQuestions[quizIndex].type}
                    </span>
                    <h3 className="text-lg font-bold text-zinc-950 leading-relaxed font-sans">
                      {quizQuestions[quizIndex].type === "definition" && (
                        <span>Which word represents this definition: <br/><strong>&ldquo;{quizQuestions[quizIndex].word.definition}&rdquo;</strong></span>
                      )}
                      {quizQuestions[quizIndex].type === "mnemonic" && (
                        <span>Which word utilizes this memory trigger key: <br/><strong>&ldquo;{customMnemonics[quizQuestions[quizIndex].word.word] || quizQuestions[quizIndex].word.mnemonic}&rdquo;</strong></span>
                      )}
                      {quizQuestions[quizIndex].type === "synonym" && (
                        <span>Which word is closely associated with these synonyms: <br/><strong>&ldquo;{quizQuestions[quizIndex].word.synonyms.slice(0, 3).join(", ")}&rdquo;</strong></span>
                      )}
                    </h3>
                  </div>

                  {/* Multiple Choice Option Buttons */}
                  <div className="space-y-2">
                    {quizQuestions[quizIndex].options.map((opt) => {
                      const isCorrectOpt = opt === quizQuestions[quizIndex].correctOption;
                      const isSelectedOpt = opt === selectedQuizOption;

                      let btnStyle = "border-zinc-200 bg-white hover:border-zinc-400 text-zinc-800";
                      if (isAnswered) {
                        if (isCorrectOpt) {
                          btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-950";
                        } else if (isSelectedOpt) {
                          btnStyle = "bg-rose-50 border-rose-400 text-rose-950";
                        } else {
                          btnStyle = "border-zinc-100 bg-white text-zinc-400 opacity-60";
                        }
                      }

                      return (
                        <button
                          key={opt}
                          onClick={() => handleQuizAnswer(opt)}
                          disabled={isAnswered}
                          className={`w-full rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-all ${btnStyle}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{opt}</span>
                            {isAnswered && isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                            {isAnswered && isSelectedOpt && !isCorrectOpt && <X className="h-4 w-4 text-rose-600" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* feedback and explanations */}
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl space-y-2 text-xs"
                    >
                      <p className="font-bold text-zinc-900 uppercase tracking-wide text-[10px]">Vocabulary Card Explanation:</p>
                      <p className="text-zinc-600 leading-relaxed">
                        <strong>{quizQuestions[quizIndex].word.word}</strong>: {quizQuestions[quizIndex].word.definition}
                      </p>
                      <p className="text-zinc-500 italic">
                        Example usage: "{quizQuestions[quizIndex].word.example}"
                      </p>
                      
                      <button
                        onClick={nextQuizQuestion}
                        className="w-full rounded-xl bg-zinc-950 py-2.5 mt-2 text-xs font-bold text-white hover:bg-zinc-800"
                      >
                        {quizIndex + 1 === quizQuestions.length ? "Finish Quiz" : "Next Question"}
                      </button>
                    </motion.div>
                  )}

                </div>

              </div>
            )}
          </div>
        )}

        {/* VIEW 4: PRINTABLE STUDY CHEAT SHEET */}
        {activeMode === "cheat-sheet" && (
          <div className="mx-auto max-w-4xl py-6 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-zinc-200 p-5 shadow-xs print:hidden">
              <div>
                <h3 className="text-sm font-bold text-zinc-950">Printable Study Guide</h3>
                <p className="text-xs text-zinc-500">
                  Generate an elegant, high-contrast print sheet for Group {selectedGroup}. Checkboxes included for tracking.
                </p>
              </div>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-800"
              >
                <Printer className="h-4 w-4" />
                <span>Print Guide</span>
              </button>
            </div>

            {/* Print Area Core Sheet */}
            <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm print:border-0 print:shadow-none space-y-6">
              
              <div className="text-center pb-6 border-b border-zinc-200 space-y-2">
                <h2 className="text-2xl font-extrabold tracking-tight text-zinc-950">
                  GRE High-Yield Vocabulary Checklist
                </h2>
                <p className="text-sm text-zinc-500">
                  Active Group Selection: {selectedGroup === "All" ? "All Combined Decks" : `Group ${selectedGroup}`} • {wordsInSelectedGroup.length} Essential Words
                </p>
                <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest">
                  Customized print layout styled in clean high-contrast elements
                </p>
              </div>

              <div className="divide-y divide-zinc-200">
                {wordsInSelectedGroup.map((item, index) => (
                  <div key={item.word} className="py-6 first:pt-0 last:pb-0 flex gap-4">
                    
                    {/* Checkboxes */}
                    <div className="pt-1 select-none print:pt-1">
                      <div className="h-5 w-5 rounded-md border-2 border-zinc-400 flex items-center justify-center font-bold text-zinc-950">
                        {masteredWords.includes(item.word) ? "✓" : ""}
                      </div>
                    </div>

                    {/* Word Details */}
                    <div className="space-y-2 flex-1">
                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <span className="text-base font-extrabold text-zinc-950">{index + 1}. {item.word}</span>
                        <span className="text-xs font-mono text-zinc-400 italic">{item.pronunciation}</span>
                        <span className="text-[10px] bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-md font-mono">{item.category}</span>
                      </div>

                      <p className="text-sm text-zinc-800 leading-relaxed font-semibold">
                        {item.definition}
                      </p>

                      <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200/50 space-y-1 text-xs">
                        <strong className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block font-mono">Memory Trick:</strong>
                        <p className="text-zinc-700 italic">"{customMnemonics[item.word] || item.mnemonic}"</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-1">
                        <div>
                          <strong className="text-zinc-500 font-bold block mb-0.5">Synonyms:</strong>
                          <p className="text-zinc-700">{item.synonyms.join(", ")}</p>
                        </div>
                        <div>
                          <strong className="text-zinc-500 font-bold block mb-0.5">Antonyms:</strong>
                          <p className="text-zinc-700">{item.antonyms.join(", ")}</p>
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              <div className="text-center text-xs text-zinc-400 border-t border-zinc-200 pt-6">
                GRE Analytical Studio • 25 Group Mastery Workbook • Printed on {new Date().toLocaleDateString()}
              </div>

            </div>

          </div>
        )}

      </main>

    </div>
  );
}
