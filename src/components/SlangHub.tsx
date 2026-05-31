import React, { useState } from "react";
import { Sparkles, Search, Wand2, HelpCircle, CheckCircle2, AlertCircle, Globe, ArrowRight, Heart } from "lucide-react";
import { getGroqApiKey } from "@/lib/storage";

interface SlangItem {
  term: string;
  meaning: string;
  regionalLabel: "US" | "UK" | "Gen-Z";
  safetyRating: "Safe for Work" | "Very Casual" | "Street Slang";
  safetyColor: string;
  example: string;
  context: string;
}

const SLANG_LIBRARY: SlangItem[] = [
  // US Slang
  {
    term: "Cap / No Cap",
    meaning: "Bohong / Jujur (Tanpa Kebohongan)",
    regionalLabel: "US",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "I highkey did all the chores today, no cap!",
    context: "Digunakan untuk menegaskan bahwa apa yang Anda katakan adalah kebenaran mutlak (no cap) atau kebohongan (cap)."
  },
  {
    term: "Bet",
    meaning: "Setuju / Tentu saja! (Sama seperti 'Okay' atau 'Deal')",
    regionalLabel: "US",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "A: 'Want to grab some tacos tonight?' B: 'Bet! Let's go.'",
    context: "Cara kasual untuk menyetujui rencana atau mengonfirmasi kesepakatan dengan antusias."
  },
  {
    term: "Rizz",
    meaning: "Kharisma / Kemampuan memikat secara romantis (Singkatan dari Charisma)",
    regionalLabel: "US",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "He's got so much rizz; he got her number in under a minute.",
    context: "Sangat populer di kalangan remaja dan internet untuk menggambarkan daya tarik verbal seseorang."
  },
  {
    term: "Ghost",
    meaning: "Menghilang tiba-tiba / Memutus komunikasi secara sepihak",
    regionalLabel: "US",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "We had a great first date, but then she lowkey ghosted me.",
    context: "Biasanya digunakan dalam konteks berkencan atau pertemanan digital ketika seseorang tiba-tiba tidak membalas pesan selamanya."
  },
  {
    term: "Slay",
    meaning: "Melakukan sesuatu dengan sangat luar biasa / Sangat keren",
    regionalLabel: "US",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "Your presentation today was so good! You absolutely slayed.",
    context: "Digunakan sebagai pujian atas penampilan, pakaian, kerja keras, atau pencapaian seseorang."
  },
  {
    term: "Lowkey & Highkey",
    meaning: "Secara diam-diam/Sedikit vs Secara terang-terangan/Sangat",
    regionalLabel: "US",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "I lowkey want to stay home, but I highkey need the money.",
    context: "Lowkey digunakan untuk perasaan halus atau rahasia, sedangkan Highkey digunakan untuk perasaan yang kuat dan jelas."
  },
  {
    term: "Clout",
    meaning: "Pengaruh / Kepopuleran / Kekuasaan (Terutama di media sosial)",
    regionalLabel: "US",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "He is just doing that ridiculous stunt for online clout.",
    context: "Biasanya digunakan secara peyoratif untuk mendeskripsikan orang yang haus perhatian demi meningkatkan followers atau popularitas."
  },
  {
    term: "Flex",
    meaning: "Pamer / Menunjukkan kekayaan, kekuatan, atau pencapaian",
    regionalLabel: "US",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "Buying that expensive sports car was a major flex.",
    context: "Berasal dari olahraga binaraga (memamerkan otot / flexing). Digunakan saat seseorang sengaja pamer."
  },
  {
    term: "Bussin",
    meaning: "Sangat lezat / Enak luar biasa (Digunakan khusus untuk makanan)",
    regionalLabel: "US",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "This home-cooked chicken curry is absolutely bussin!",
    context: "Slang kuliner kasual yang sangat populer di media sosial (Tiktok/Instagram) saat memakan makanan lezat."
  },
  {
    term: "Cringe",
    meaning: "Merasa geli, malu, atau tidak nyaman melihat tingkah aneh orang lain",
    regionalLabel: "US",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "His old Facebook posts from 2012 make me cringe.",
    context: "Dipakai untuk mendeskripsikan ekspresi fisik ketika melihat kelakuan canggung, aneh, atau memalukan."
  },
  {
    term: "Shook",
    meaning: "Sangat terkejut / Terperangah / Gemetar kaget",
    regionalLabel: "US",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "I was completely shook by the ending of that movie.",
    context: "Kata sifat untuk menyebut perasaan kaget luar biasa atas suatu kejadian yang tidak disangka-sangka."
  },
  // UK Slang
  {
    term: "Chuffed",
    meaning: "Sangat senang / Puas / Bangga",
    regionalLabel: "UK",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "I was absolutely chuffed when I found out I passed the IELTS exam!",
    context: "Ungkapan kebahagiaan khas Inggris Raya atas sebuah pencapaian kecil atau besar."
  },
  {
    term: "Gobsmacked",
    meaning: "Tercengang / Sangat terkejut (Sampai mulut menganga)",
    regionalLabel: "UK",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "I was completely gobsmacked when they announced the winner.",
    context: "Berasal dari kata 'gob' (mulut di Inggris) dan 'smack' (memukul) - secara harfiah terpukul mulutnya karena kaget."
  },
  {
    term: "Gutted",
    meaning: "Sangat kecewa / Hancur perasaannya",
    regionalLabel: "UK",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "We played so well, but losing the final minute made us gutted.",
    context: "Digunakan ketika Anda merasa sangat kecewa atau sedih tentang suatu situasi yang tidak berjalan sesuai rencana."
  },
  {
    term: "Knackered",
    meaning: "Sangat lelah / Habis tenaga / Loyo",
    regionalLabel: "UK",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "After working a 12-hour shift, I'm absolutely knackered.",
    context: "Bahasa slang populer di Inggris dan Australia untuk menyebut rasa lelah yang ekstrem."
  },
  {
    term: "Fancy",
    meaning: "Menyukai / Tertarik secara romantis (atau menginginkan sesuatu)",
    regionalLabel: "UK",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "Do you fancy going for a quick coffee this afternoon?",
    context: "Digunakan baik untuk ketertarikan romantis ('I fancy him') maupun keinginan kasual ('Do you fancy a snack?')."
  },
  {
    term: "Cheerio",
    meaning: "Selamat tinggal / Dadah / Sampai jumpa",
    regionalLabel: "UK",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "Alright mate, I am off now. Cheerio!",
    context: "Cara yang sangat ramah dan ceria untuk mengucapkan perpisahan di Inggris Raya."
  },
  {
    term: "Dodgy",
    meaning: "Mencurigakan / Berbahaya / Kualitas buruk & tidak aman",
    regionalLabel: "UK",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "I wouldn't buy food from that dodgy stall down the alley.",
    context: "Digunakan untuk menggambarkan tempat, barang, atau orang yang diragukan kejujuran atau kualitas keselamatannya."
  },
  {
    term: "Quid",
    meaning: "Satu pound sterling (£1) - Setara dengan 'Buck' dalam Dollar",
    regionalLabel: "UK",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "Could you lend me twenty quid for the taxi home?",
    context: "Sangat umum dipakai di Inggris Raya saat mendiskusikan harga barang sehari-hari."
  },
  {
    term: "Mate & Bloke",
    meaning: "Teman/Sobat & Laki-laki/Pria",
    regionalLabel: "UK",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "He is a lovely bloke once you get to know him, mate.",
    context: "'Mate' adalah sapaan ramah untuk kawan, sedangkan 'Bloke' digunakan untuk menyebut pria secara kasual."
  },
  // Gen-Z & Internet Slang
  {
    term: "Sus",
    meaning: "Mencurigakan / Aneh (Singkatan dari Suspicious)",
    regionalLabel: "Gen-Z",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "That website looks a bit sus; I wouldn't enter your password there.",
    context: "Dipopulerkan oleh game Among Us, sekarang dipakai sehari-hari untuk mendeteksi kebohongan atau bahaya."
  },
  {
    term: "G.O.A.T.",
    meaning: "Terhebat Sepanjang Masa (Greatest Of All Time)",
    regionalLabel: "Gen-Z",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "Messi is officially the G.O.A.T of football.",
    context: "Akronim pujian tertinggi untuk atlet, musisi, atau orang yang dianggap terbaik di bidangnya."
  },
  {
    term: "Simp",
    meaning: "Orang yang terlalu tunduk / Berlebihan memuja seseorang demi perhatian romantis",
    regionalLabel: "Gen-Z",
    safetyRating: "Street Slang",
    safetyColor: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    example: "He keeps buying her expensive gifts even though they aren't dating. What a simp.",
    context: "Kadang bernada sedikit mengejek untuk orang yang mengorbankan harga diri demi menuruti kemauan gebetannya."
  },
  {
    term: "Main Character",
    meaning: "Orang yang menjadi pusat perhatian / Menikmati hidup dengan gaya layaknya tokoh utama film",
    regionalLabel: "Gen-Z",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "She put on her headphones, stared out the train window, and gave major main character energy.",
    context: "Dipakai untuk menggambarkan vibes seseorang yang percaya diri, dramatis, atau sangat menonjol di ruang publik."
  },
  {
    term: "Vibe Check",
    meaning: "Menilai getaran energi atau suasana hati seseorang/lingkungan",
    regionalLabel: "Gen-Z",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "We just sat down in the quiet park for a quick vibe check.",
    context: "Cara kasual untuk memvalidasi apakah situasi atau sikap seseorang menyenangkan (positive vibe) atau negatif."
  },
  {
    term: "Tea / Spill the Tea",
    meaning: "Gosip hangat / Membocorkan gosip atau kebenaran rahasia",
    regionalLabel: "Gen-Z",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "Sit down and spill the tea! I want to know what happened at the office today.",
    context: "Digunakan di internet untuk meminta gosip terupdate. 'Tea' adalah kiasan untuk rahasia tersembunyi."
  },
  {
    term: "Bruh",
    meaning: "Seruan untuk mengungkapkan keheranan, kekecewaan, atau rasa lelah",
    regionalLabel: "Gen-Z",
    safetyRating: "Very Casual",
    safetyColor: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    example: "Bruh, you really lost the car keys again?",
    context: "Modifikasi dari kata 'Brother', digunakan secara universal sebagai reaksi atas hal konyol atau mengecewakan."
  },
  {
    term: "Understood the Assignment",
    meaning: "Melakukan tugas dengan sangat sempurna melebihi ekspektasi",
    regionalLabel: "Gen-Z",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "She dressed up perfectly for the retro-themed gala. She understood the assignment.",
    context: "Sering digunakan di kolom komentar media sosial untuk memuji seseorang yang totalitas dalam melakukan sesuatu."
  },
  {
    term: "Salty",
    meaning: "Merasa kesal, marah, atau iri hati karena hal sepele atau kekalahan",
    regionalLabel: "Gen-Z",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "He is just salty because I beat him in the video game match.",
    context: "Menggambarkan suasana hati yang ketus atau sinis karena kecewa atas suatu kejadian kecil."
  },
  {
    term: "Gucci",
    meaning: "Bagus / Aman / Keren (Sama seperti 'Good' atau 'Cool')",
    regionalLabel: "Gen-Z",
    safetyRating: "Safe for Work",
    safetyColor: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    example: "A: 'Are we still meeting at five?' B: 'Yeah, we are Gucci.'",
    context: "Slang yang meminjam nama brand fashion mewah 'Gucci' untuk mengindikasikan bahwa segala hal berada dalam kondisi prima."
  }
];

export default function SlangHub({
  hasApiKey,
  onOpenSettings,
}: {
  hasApiKey: boolean;
  onOpenSettings: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"ALL" | "US" | "UK" | "Gen-Z">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Try Using It State
  const [testingSlang, setTestingSlang] = useState<string | null>(null);
  const [userSentence, setUserSentence] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    status: "success" | "warning" | "error";
    feedback: string;
    corrected?: string;
  } | null>(null);

  // AI Decoder State
  const [decoderInput, setDecoderInput] = useState("");
  const [isDecoding, setIsDecoding] = useState(false);
  const [decodedOutput, setDecodedOutput] = useState<{
    translation: string;
    glossary: { term: string; meaning: string; style: string }[];
    tip: string;
  } | null>(null);
  const [decoderError, setDecoderError] = useState<string | null>(null);

  // Filter slang based on tab and search query
  const filteredSlang = SLANG_LIBRARY.filter((item) => {
    const matchesTab = activeTab === "ALL" || item.regionalLabel === activeTab;
    const matchesSearch =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Local Sentence Analyzer (if API key is missing)
  const runLocalAnalysis = (slangTerm: string, sentence: string) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      // Clean target slang name to check (e.g. "Cap" from "Cap / No Cap")
      const termsToCheck = slangTerm.toLowerCase().split("/").map(t => t.trim());
      const hasSlang = termsToCheck.some(term => sentence.toLowerCase().includes(term));

      if (!sentence.trim()) {
        setAnalysisResult({
          status: "error",
          feedback: "Kalimat tidak boleh kosong! Tuliskan sesuatu dahulu.",
        });
      } else if (!hasSlang) {
        setAnalysisResult({
          status: "warning",
          feedback: `Sepertinya Anda lupa menyertakan kata slang "${slangTerm}" di dalam kalimat Anda. Pastikan ejaannya sudah mirip!`,
        });
      } else {
        setAnalysisResult({
          status: "success",
          feedback: `Hebat! Anda berhasil menggunakan slang "${slangTerm}" dalam kalimat. Secara struktur kalimat Anda terlihat bagus untuk percakapan kasual! Pasang Groq API Key di pengaturan untuk analisis tata bahasa dan keserasian konteks yang jauh lebih mendalam oleh AI.`,
        });
      }
      setIsAnalyzing(false);
    }, 800);
  };

  // AI Sentence Analyzer via Groq
  const runAIAnalysis = async (slangTerm: string, sentence: string) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    try {
      const apiKey = getGroqApiKey();
      const systemPrompt = `You are LexiFlow's Modern Slang and Conversation Specialist.
Analyze the user's sentence attempting to use the English slang: "${slangTerm}".
Provide feedback in a valid JSON object format containing:
{
  "status": "success" (if used naturally and grammatically correct) or "warning" (if meaning is correct but sounds unnatural/awkward) or "error" (if grammar is wrong or used in completely incorrect context),
  "feedback": "Friendly, encouraging explanation of their usage, whether it is appropriate in this social context, and advice on tone. Write in Indonesian.",
  "corrected": "If there are grammar mistakes or if they can phrase it more naturally, write the full corrected sentence here. If perfect, leave empty."
}
Return ONLY JSON. Do not wrap in markdown code blocks.`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `My sentence using "${slangTerm}": "${sentence}"` }
          ],
          response_format: { type: "json_object" },
          temperature: 0.6
        }),
      });

      if (!response.ok) throw new Error("Groq API error.");
      const data = await response.json();
      const parsed = JSON.parse(data.choices[0].message.content);
      setAnalysisResult(parsed);
    } catch (err) {
      console.error(err);
      setAnalysisResult({
        status: "error",
        feedback: "Gagal terhubung dengan Groq AI. Menjalankan analisis lokal sebagai gantinya...",
      });
      setTimeout(() => runLocalAnalysis(slangTerm, sentence), 1000);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyzeSentence = (slangTerm: string) => {
    if (hasApiKey) {
      runAIAnalysis(slangTerm, userSentence);
    } else {
      runLocalAnalysis(slangTerm, userSentence);
    }
  };

  // AI Decoder via Groq
  const handleDecodeSlang = async () => {
    if (!decoderInput.trim()) return;
    setIsDecoding(true);
    setDecoderError(null);
    setDecodedOutput(null);

    if (!hasApiKey) {
      setDecoderError("Anda memerlukan Groq API Key terkonfigurasi untuk memecahkan kode slang penuh secara dinamis.");
      setIsDecoding(false);
      return;
    }

    try {
      const apiKey = getGroqApiKey();
      const systemPrompt = `You are LexiFlow's Dynamic Slang Decoder.
The user will input a text (lyrics, social media post, dialogue) full of modern English slang.
Translate the text into natural, polite, and standard English.
Also extract each slang term used, providing its definition, standard equivalent, and social register.
Provide the response strictly as a JSON object with this format:
{
  "translation": "The full translated standard English text",
  "glossary": [
    { "term": "slang word", "meaning": "Indonesian definition", "style": "Casual/Internet/British/etc" }
  ],
  "tip": "A quick learning tip in Indonesian regarding when to avoid these slang words or how they evolved."
}
Return ONLY valid JSON. No markdown backticks.`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: `Decode this slang text: "${decoderInput}"` }
          ],
          response_format: { type: "json_object" },
          temperature: 0.5
        }),
      });

      if (!response.ok) throw new Error("Groq API communication failed.");
      const data = await response.json();
      const parsed = JSON.parse(data.choices[0].message.content);
      setDecodedOutput(parsed);
    } catch (err) {
      console.error(err);
      setDecoderError("Terjadi kegagalan saat menghubungi AI. Periksa koneksi internet dan API Key Anda.");
    } finally {
      setIsDecoding(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 animate-fade-in">
      
      {/* Premium Bento Header */}
      <div className="glass-panel rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 rounded-full blur-3xl" />
        <div className="flex flex-col gap-2 z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-extrabold px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20 tracking-wider">
              Conversational Mastery
            </span>
            <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">
              <Globe className="h-3 w-3" /> US & UK Dialects
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-slate-800">
            LexiFlow <span className="text-primary">Slang Hub</span>
          </h2>
          <p className="text-slate-500 font-semibold max-w-2xl text-sm leading-relaxed">
            Kuasai bahasa gaul sehari-hari yang dipakai oleh penutur asli di media sosial, lagu, dan tongkrongan. Belajar kapan harus menggunakannya secara aman agar terdengar natural.
          </p>
        </div>
        
        <div className="flex items-center gap-3 shrink-0 z-10">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner border border-primary/20">
            <Sparkles className="h-6 w-6 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Main Grid: Left is Slang Dictionary, Right is AI Decoder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Dictionary Panel (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="glass-panel rounded-2xl p-6 flex flex-col gap-5">
            
            {/* Search & Filter Header */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-card-border/60">
                {(["ALL", "US", "UK", "Gen-Z"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setTestingSlang(null);
                      setAnalysisResult(null);
                      setUserSentence("");
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer ${
                      activeTab === tab
                        ? "bg-primary text-white shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {tab === "ALL" ? "Semua Dialek" : tab === "Gen-Z" ? "Internet/Gen-Z" : `${tab} Slang`}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari slang atau arti..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-card-border rounded-xl text-xs bg-white text-slate-700 focus:outline-none focus:border-primary/50 transition-all font-semibold placeholder-slate-400"
                />
              </div>
            </div>

            {/* Grid of Slang Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[620px] overflow-y-auto pr-2">
              {filteredSlang.length > 0 ? (
                filteredSlang.map((item) => (
                  <div
                    key={item.term}
                    className={`glass-card rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between gap-4 hover:-translate-y-0.5 ${
                      testingSlang === item.term
                        ? "ring-2 ring-primary border-primary bg-sky-50/20"
                        : "hover:border-primary/30"
                    }`}
                  >
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-extrabold text-slate-800 tracking-tight">
                          {item.term}
                        </span>
                        <span className="text-[10px] font-black bg-slate-200/80 px-2 py-0.5 rounded border border-slate-300/50 text-slate-600">
                          {item.regionalLabel}
                        </span>
                      </div>
                      
                      <div className="text-xs font-semibold text-slate-500 leading-relaxed border-l-2 border-primary/20 pl-2">
                        <span className="text-[10px] block uppercase tracking-wider text-primary font-bold">Definisi:</span>
                        {item.meaning}
                      </div>

                      <div className="text-[11px] text-slate-600 italic bg-slate-50 p-2 rounded-lg border border-slate-200/40">
                        "{item.example}"
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/40 mt-1">
                      <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded border ${item.safetyColor}`}>
                        {item.safetyRating}
                      </span>

                      <button
                        onClick={() => {
                          setTestingSlang(item.term);
                          setUserSentence("");
                          setAnalysisResult(null);
                        }}
                        className="text-[10px] font-bold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        Coba Pakai <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 py-12 flex flex-col items-center justify-center text-slate-400 gap-3">
                  <HelpCircle className="h-10 w-10 text-slate-300" />
                  <span className="text-xs font-bold">Tidak ada kata slang yang cocok dengan pencarian Anda.</span>
                </div>
              )}
            </div>

            {/* Interactive Trial Area */}
            {testingSlang && (
              <div className="mt-4 p-5 rounded-2xl bg-slate-50 border border-card-border/80 flex flex-col gap-4 animate-slide-in">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Latihan Konteks: <span className="text-primary font-black underline">{testingSlang}</span>
                  </h4>
                  <button
                    onClick={() => {
                      setTestingSlang(null);
                      setAnalysisResult(null);
                    }}
                    className="text-[10px] text-slate-400 hover:text-slate-600 font-bold"
                  >
                    Batal
                  </button>
                </div>

                <div className="flex flex-col gap-2.5">
                  <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                    {SLANG_LIBRARY.find(s => s.term === testingSlang)?.context}
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder={`Tulis kalimat bahasa Inggris Anda menggunakan "${testingSlang}"...`}
                      value={userSentence}
                      onChange={(e) => setUserSentence(e.target.value)}
                      className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary/50 font-semibold"
                    />
                    <button
                      onClick={() => handleAnalyzeSentence(testingSlang)}
                      disabled={isAnalyzing}
                      className="bg-primary hover:bg-primary-hover disabled:bg-slate-300 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer shrink-0"
                    >
                      {isAnalyzing ? (
                        <div className="h-3 w-3 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      ) : (
                        <Wand2 className="h-3.5 w-3.5" />
                      )}
                      Analisis
                    </button>
                  </div>
                </div>

                {/* Analysis Feedback Panel */}
                {analysisResult && (
                  <div className={`p-4 rounded-xl border flex gap-3 animate-fade-in ${
                    analysisResult.status === "success"
                      ? "bg-emerald-50/50 border-emerald-200 text-emerald-800"
                      : analysisResult.status === "warning"
                      ? "bg-amber-50/50 border-amber-200 text-amber-800"
                      : "bg-rose-50/50 border-rose-200 text-rose-800"
                  }`}>
                    {analysisResult.status === "success" ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-5 w-5 shrink-0 text-amber-500 mt-0.5" />
                    )}
                    
                    <div className="flex flex-col gap-1.5 text-xs font-semibold">
                      <span className="font-extrabold uppercase text-[10px] tracking-wider">
                        Hasil Analisis {analysisResult.status === "success" ? "Tepat!" : "Perlu Penyesuaian"}
                      </span>
                      <p className="leading-relaxed text-slate-700 font-medium">
                        {analysisResult.feedback}
                      </p>
                      {analysisResult.corrected && (
                        <div className="mt-2 bg-white/70 p-2.5 rounded-lg border border-slate-200/50">
                          <span className="text-[10px] block text-slate-400 font-bold uppercase">Saran Kalimat:</span>
                          <span className="text-slate-800 font-bold block mt-0.5 font-mono">
                            {analysisResult.corrected}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Slang Decoder Sidebar (4 Columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="glass-panel rounded-2xl p-6 flex flex-col gap-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-20 w-20 bg-primary/5 rounded-full blur-2xl" />
            
            <div className="flex flex-col gap-1 z-10">
              <h3 className="text-sm font-black text-slate-800 flex items-center gap-1.5">
                <Wand2 className="h-4.5 w-4.5 text-primary" />
                AI Slang Decoder
              </h3>
              <p className="text-[11px] text-slate-400 font-semibold leading-relaxed">
                Salin & tempel lirik lagu, caption medsos, atau obrolan asing penuh slang di bawah ini untuk diterjemahkan oleh AI.
              </p>
            </div>

            <div className="flex flex-col gap-3.5 z-10">
              <textarea
                placeholder="Contoh: 'I lowkey got caught capping and bro literally ghosted me because he is a major simp, no cap...'"
                value={decoderInput}
                onChange={(e) => setDecoderInput(e.target.value)}
                rows={4}
                className="w-full p-3 border border-slate-200 rounded-xl text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary/50 font-semibold leading-relaxed resize-none"
              />

              {hasApiKey ? (
                <button
                  onClick={handleDecodeSlang}
                  disabled={isDecoding || !decoderInput.trim()}
                  className="w-full bg-gradient-to-r from-primary to-primary-hover hover:scale-[1.01] transition-all disabled:opacity-50 text-white font-extrabold text-xs py-3 rounded-xl shadow-md shadow-primary/10 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isDecoding ? (
                    <>
                      <div className="h-3.5 w-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Memecahkan Sandi Slang...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Pecahkan Sandi AI</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={onOpenSettings}
                  className="w-full bg-slate-100 hover:bg-slate-200 border border-slate-300/60 text-slate-700 font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  <span>Config Key untuk Buka Decoder</span>
                </button>
              )}
            </div>

            {/* Error Notification */}
            {decoderError && (
              <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold leading-relaxed flex items-start gap-2 animate-fade-in">
                <AlertCircle className="h-4 w-4 shrink-0 text-rose-500 mt-0.5" />
                <span>{decoderError}</span>
              </div>
            )}

            {/* Decoded Output UI */}
            {decodedOutput && (
              <div className="flex flex-col gap-4 border-t border-slate-200/60 pt-4 mt-1 animate-slide-in">
                
                {/* Standard Translation */}
                <div className="flex flex-col gap-1 bg-sky-50/30 p-3 rounded-xl border border-sky-100/50">
                  <span className="text-[10px] font-black uppercase tracking-wider text-primary">Arti Inggris Standar:</span>
                  <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                    "{decodedOutput.translation}"
                  </p>
                </div>

                {/* Glossary breakdown */}
                {decodedOutput.glossary && decodedOutput.glossary.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Kata Gauli Terurai:</span>
                    <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto pr-1">
                      {decodedOutput.glossary.map((g, i) => (
                        <div key={i} className="bg-white p-2 rounded-lg border border-slate-200/50 flex flex-col gap-0.5">
                          <div className="flex justify-between items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-800">{g.term}</span>
                            <span className="text-[8px] bg-slate-100 text-slate-400 font-bold px-1.5 py-0.2 rounded border border-slate-200">
                              {g.style}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 font-semibold">{g.meaning}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Tip Box */}
                {decodedOutput.tip && (
                  <div className="p-3 bg-amber-50/50 border border-amber-200/40 rounded-xl flex gap-2.5">
                    <HelpCircle className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-0.5 text-xs font-semibold text-amber-900">
                      <span className="font-extrabold uppercase text-[9px] tracking-wider">Tips Sosial:</span>
                      <p className="text-[11px] leading-relaxed text-slate-600 font-medium">
                        {decodedOutput.tip}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
