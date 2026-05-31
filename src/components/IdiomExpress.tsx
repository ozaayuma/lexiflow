import React, { useState, useEffect } from "react";
import { Quote, Sparkles, CheckCircle2, RotateCcw, AlertCircle, Wand2, Info, Zap } from "lucide-react";
import { getGroqApiKey } from "@/lib/storage";

interface IdiomItem {
  id: string;
  term: string;
  clue: string;
  figurativeMeaning: string;
  literalMeaning: string;
  etymology: string;
  example: string;
}

const IDIOM_LIBRARY: IdiomItem[] = [
  {
    id: "bite-bullet",
    term: "Bite the bullet",
    clue: "Bayangkan menggigit sebutir peluru logam...",
    figurativeMeaning: "Menghadapi situasi sulit atau menyakitkan dengan keberanian penuh dan menyelesaikannya tanpa mengeluh.",
    literalMeaning: "Menggigit peluru logam keras secara fisik di mulut Anda.",
    etymology: "Berasal dari zaman medan perang kuno sebelum penemuan obat bius (anestesi). Tentara yang harus dioperasi secara darurat diminta menggigit peluru timah keras untuk meredam rasa sakit mereka.",
    example: "I decided to bite the bullet and go to the dentist to fix my toothache."
  },
  {
    id: "break-leg",
    term: "Break a leg",
    clue: "Mendoakan patah tulang agar sukses besar...",
    figurativeMeaning: "Semoga sukses! (Digunakan secara khusus sebelum seseorang tampil di panggung, ujian presentasi, atau pidato).",
    literalMeaning: "Mengalami kecelakaan patah tulang kaki.",
    etymology: "Berasal dari dunia teater kuno yang percaya takhayul bahwa mendoakan hal buruk secara verbal justru akan menolak bala dan mendatangkan keberuntungan besar bagi aktor.",
    example: "You are going to deliver a wonderful piano concert tonight. Break a leg!"
  },
  {
    id: "spill-beans",
    term: "Spill the beans",
    clue: "Menumpahkan seluruh kacang dari wadah...",
    figurativeMeaning: "Membocorkan rahasia atau rencana rahasia secara tidak sengaja maupun sengaja.",
    literalMeaning: "Membuat biji-biji kacang berceceran di lantai.",
    etymology: "Di Yunani kuno, sistem pemungutan suara rahasia menggunakan biji kacang berwarna (putih untuk setuju, hitam untuk menolak). Jika wadah kacang tersenggol dan tumpah, rahasia pemenang pemilu bocor sebelum waktunya.",
    example: "We were planning a huge surprise party for mother, but my little sister spilled the beans."
  },
  {
    id: "hit-sack",
    term: "Hit the sack",
    clue: "Memukul karung dengan bantal...",
    figurativeMeaning: "Pergi tidur atau istirahat karena sudah sangat mengantuk dan lelah.",
    literalMeaning: "Memukul atau meninju karung goni secara fisik.",
    etymology: "Dahulu kala, kasur terbuat dari karung goni (sack) yang diisi jerami kasar. Sebelum tidur, orang harus memukul-mukul karung tersebut untuk melunakkan jerami di dalamnya agar nyaman ditiduri.",
    example: "I am absolutely exhausted after writing this program. Time to hit the sack!"
  },
  {
    id: "blue-moon",
    term: "Once in a blue moon",
    clue: "Menunggu bulan di langit menyala biru...",
    figurativeMeaning: "Sangat jarang terjadi; peristiwa langka yang hampir tidak pernah terjadi dalam kehidupan sehari-hari.",
    literalMeaning: "Kejadian astronomi di mana bulan benar-benar berwarna biru.",
    etymology: "'Blue moon' adalah istilah astronomi untuk fenomena langka di mana bulan purnama terjadi dua kali dalam satu bulan kalender yang sama. Ini hanya terjadi rata-rata sekali setiap 2,7 tahun.",
    example: "My brother lives all the way in Japan, so we only meet once in a blue moon."
  },
  {
    id: "piece-cake",
    term: "Piece of cake",
    clue: "Menggigit sepotong kue manis yang lembut...",
    figurativeMeaning: "Tugas atau pekerjaan yang sangat mudah diselesaikan tanpa kesulitan sama sekali.",
    literalMeaning: "Satu iris kue ulang tahun.",
    etymology: "Berasal dari tradisi tarian abad ke-19 di Amerika Serikat (Cakewalk), di mana pasangan yang menari paling anggun dan serasi akan dihadiahi kue besar secara cuma-cuma karena permainannya yang mudah.",
    example: "Don't stress over the English spelling quiz; it's going to be a piece of cake."
  },
  {
    id: "burn-oil",
    term: "Burn the midnight oil",
    clue: "Menyalakan lampu minyak di meja belajar jam 3 pagi...",
    figurativeMeaning: "Belajar keras, membaca, atau bekerja lembur sampai larut malam.",
    literalMeaning: "Membakar minyak tanah pada lampu tradisional di tengah malam.",
    etymology: "Berasal dari era sebelum ada listrik. Satu-satunya cara bagi ilmuwan, penulis, dan pelajar untuk bekerja di malam hari adalah membakar minyak pelita pada lampu meja mereka.",
    example: "I had to burn the midnight oil last night to study for my IELTS essay writing."
  },
  {
    id: "under-weather",
    term: "Under the weather",
    clue: "Berdiri kehujanan tanpa payung...",
    figurativeMeaning: "Merasa kurang sehat, tidak enak badan, lelah, atau sakit ringan.",
    literalMeaning: "Berada tepat di bawah guyuran cuaca buruk.",
    etymology: "Berasal dari istilah pelayaran kapal laut. Ketika cuaca badai melanda, para pelaut yang mabuk laut diperintahkan turun ke dek paling bawah kapal ('under the deck') untuk menghindari cuaca buruk.",
    example: "I won't make it to school today; I'm feeling a bit under the weather."
  },
  {
    id: "break-ice",
    term: "Break the ice",
    clue: "Memahat bongkahan es balok yang tebal di tengah pesta...",
    figurativeMeaning: "Mencairkan suasana kaku dan canggung saat pertama kali berkenalan dengan orang baru agar terasa akrab.",
    literalMeaning: "Memecahkan es batu tebal menggunakan palu besi.",
    etymology: "Berasal dari kapal pemecah es (icebreaker ships) yang dikirim pelabuhan kuno untuk membuka jalur perairan membeku agar kapal dagang asing lainnya dapat berlayar masuk dan berdagang dengan lancar.",
    example: "The host told a funny, lighthearted story to break the ice at the start of the business conference."
  },
  {
    id: "hit-nail",
    term: "Hit the nail on the head",
    clue: "Memukul kepala paku tepat di bagian tengah dengan palu...",
    figurativeMeaning: "Mengidentifikasi, menebak, atau menyebutkan penyebab utama suatu masalah secara sangat tepat dan akurat.",
    literalMeaning: "Memukul ujung kepala paku secara sangat presisi.",
    etymology: "Berasal dari keahlian pertukangan kayu kuno abad pertengahan. Memukul paku tepat di tengah kepalanya adalah hal sulit namun krusial agar struktur kayu kokoh sempurna.",
    example: "Your visual design review absolutely hit the nail on the head."
  },
  {
    id: "arm-leg",
    term: "Cost an arm and a leg",
    clue: "Membayar belanjaan dengan memotong tangan dan kaki di kasir...",
    figurativeMeaning: "Sangat mahal sekali; membutuhkan biaya finansial yang luar biasa tinggi atau tidak masuk akal.",
    literalMeaning: "Membeli barang dengan menukarkan bagian tangan dan kaki Anda sendiri.",
    etymology: "Berasal dari para pelukis potret ternama abad ke-18. Mereka mematok harga murah jika hanya melukis wajah, namun harganya melonjak drastis jika pemesan ingin digambarkan lengkap dengan lengan dan kakinya.",
    example: "I would love to buy that new titanium laptop, but it costs an arm and a leg."
  },
  {
    id: "cat-bag",
    term: "Let the cat out of the bag",
    clue: "Membuka tas belanjaan lalu tiba-tiba kucing melompat keluar...",
    figurativeMeaning: "Membocorkan rahasia atau kejutan secara tidak sengaja (atau sengaja) kepada khalayak umum.",
    literalMeaning: "Membiarkan seekor kucing keluar dari dalam karung belanja.",
    etymology: "Berasal dari trik tipuan pedagang pasar gelap abad pertengahan di Inggris. Mereka mengganti anak babi berharga mahal dengan kucing murah di dalam karung tertutup. Jika pembeli membuka karungnya sebelum membayar, tipu daya terbongkar!",
    example: "We wanted the farewell party to be a secret, but Sarah let the cat out of the bag."
  },
  {
    id: "wrong-tree",
    term: "Barking up the wrong tree",
    clue: "Anjing pemburu menggonggong di bawah pohon yang kosong...",
    figurativeMeaning: "Mengikuti alur pemikiran, tindakan, atau tuduhan yang keliru; mencari solusi di tempat yang salah.",
    literalMeaning: "Menggonggong keras di bawah pohon yang tidak ditempati buruan.",
    etymology: "Berasal dari tradisi berburu rakun dengan bantuan anjing pelacak di Amerika Serikat. Rakun cerdik sering melompat ke pohon sebelah tanpa ketahuan, membuat anjing pemburu tetap menggonggong di pohon lama yang kosong.",
    example: "If you think I broke your phone, you are barking up the wrong tree. I wasn't even in the office."
  },
  {
    id: "cry-wolf",
    term: "Cry wolf",
    clue: "Anak gembala berteriak histeris di atas bukit rumput...",
    figurativeMeaning: "Memberikan peringatan palsu atau berbohong berkali-kali sehingga ketika bahaya sesungguhnya datang, tidak ada lagi yang percaya.",
    literalMeaning: "Berteriak panik karena kedatangan serigala imajiner.",
    etymology: "Berdasarkan fabel kuno Aesop tentang anak gembala nakal yang hobi menipu penduduk desa dengan berteriak 'Serigala!' demi hiburan belaka, sampai akhirnya ia benar-benar diserang serigala asli namun tidak ditolong.",
    example: "If you keep crying wolf about computer bugs, developers will ignore your support tickets."
  },
  {
    id: "blessing-disguise",
    term: "Blessing in disguise",
    clue: "Awan badai abu-abu seram yang ternyata menyirami kebun bunga kering...",
    figurativeMeaning: "Kejadian buruk atau musibah di awal yang pada akhirnya berbalik mendatangkan hasil yang sangat menguntungkan dan indah.",
    literalMeaning: "Sebuah berkah yang memakai topeng seram.",
    etymology: "Berasal dari tulisan puitis religius abad ke-18 untuk menggambarkan bahwa kesulitan hidup yang dihadapi seringkali merupakan bentuk awal dari anugerah indah tersembunyi.",
    example: "Losing that client was a blessing in disguise because it let us focus on larger projects."
  },
  {
    id: "dime-dozen",
    term: "A dime a dozen",
    clue: "Mendapatkan selusin apel hanya dengan koin murah...",
    figurativeMeaning: "Sangat biasa, murahan, mudah didapatkan di mana-mana, dan tidak memiliki nilai keunikan sama sekali.",
    literalMeaning: "Menghargai selusin barang seharga koin 10 sen dollar (dime).",
    etymology: "Berasal dari pasar kelontong abad ke-19 di Amerika Serikat, di mana barang-barang komoditas murah yang melimpah (seperti telur atau buah) dijual murah seharga satu dime untuk selusin.",
    example: "Fitness tracking applications on smartphones are a dime a dozen these days."
  },
  {
    id: "beat-bush",
    term: "Beat around the bush",
    clue: "Memukul semak belukar di sekitar pohon ketimbang memukul intinya...",
    figurativeMeaning: "Berbicara berputar-putar tanpa langsung ke pokok inti pembicaraan karena merasa canggung, sungkan, atau takut.",
    literalMeaning: "Memukul-mukul semak-semak liar di sekitarnya secara tidak terarah.",
    etymology: "Berasal dari teknik berburu babi hutan di Inggris kuno. Para pemburu memukul-mukul semak di sekeliling hutan terlebih dahulu agar babi terkejut keluar ke area terbuka, alih-alih langsung menusuk semak utama yang berbahaya.",
    example: "Stop beating around the bush and just tell me if I passed the interview!"
  },
  {
    id: "miss-boat",
    term: "Miss the boat",
    clue: "Berlari ke dermaga namun hanya bisa menatap kapal pesiar berlayar pergi...",
    figurativeMeaning: "Kehilangan kesempatan emas atau peluang berharga karena bertindak terlalu lambat atau terlambat mengambil keputusan.",
    literalMeaning: "Ditinggal pergi oleh kapal penyeberangan laut.",
    etymology: "Berasal dari era pelayaran kapal laut komersial abad ke-19. Kapal selalu berangkat tepat waktu, dan penumpang yang terlambat satu menit saja terpaksa tertinggal di pelabuhan tanpa refund tiket.",
    example: "I applied for the university scholarship too late and missed the boat."
  },
  {
    id: "bite-more",
    term: "Bite off more than you can chew",
    clue: "Menjejalkan satu burger raksasa penuh ke dalam mulut sekaligus...",
    figurativeMeaning: "Mengambil tanggung jawab, tugas, atau pekerjaan yang melebihi kapasitas kemampuan fisik atau mental Anda.",
    literalMeaning: "Menggigit makanan melebihi volume mulut sehingga tidak bisa dikunyah.",
    etymology: "Berasal dari kebiasaan para pekerja perkebunan tembakau Amerika abad ke-19 yang mengunyah tembakau padat. Mereka sering memotong bongkahan tembakau terlalu besar hingga mulut tersumbat kaku.",
    example: "By taking on three separate freelance projects at once, I definitely bit off more than I could chew."
  },
  {
    id: "burn-bridges",
    term: "Burn bridges",
    clue: "Membakar jembatan kayu tepat di belakang Anda...",
    figurativeMeaning: "Merusak hubungan baik secara permanen dengan seseorang atau perusahaan sehingga tidak ada lagi jalan untuk berbalik.",
    literalMeaning: "Membakar jembatan kayu penghubung penyeberangan.",
    etymology: "Berasal dari taktik militer perang kuno. Jenderal membakar jembatan yang baru saja mereka seberangi agar musuh tidak bisa mengejar, sekaligus memotong opsi mundur bagi pasukannya agar bertarung sampai mati.",
    example: "Never burn bridges when resigning from a company; you might need their reference in the future."
  }
];

export default function IdiomExpress({
  hasApiKey,
  onOpenSettings,
  onAddXp,
}: {
  hasApiKey: boolean;
  onOpenSettings: () => void;
  onAddXp: (amount: number) => void;
}) {
  // Mastery Progress persistence in localStorage
  const [masteredIds, setMasteredIds] = useState<string[]>([]);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  
  // Custom evaluator state
  const [userParagraph, setUserParagraph] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationFeedback, setEvaluationFeedback] = useState<{
    status: "natural" | "awkward" | "incorrect";
    feedback: string;
    suggestions?: string;
  } | null>(null);

  // Load mastered idioms on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("lexiflow_mastered_idioms");
      if (saved) {
        try {
          setMasteredIds(JSON.parse(saved));
        } catch {
          setMasteredIds([]);
        }
      }
    }
  }, []);

  // Flip card toggle
  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Toggle master status
  const handleToggleMaster = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid flipping the card when clicking the mastery button
    
    let updated: string[];
    const isNowMastered = !masteredIds.includes(id);

    if (isNowMastered) {
      updated = [...masteredIds, id];
      // Reward +15 XP!
      onAddXp(15);
    } else {
      updated = masteredIds.filter((item) => item !== id);
    }

    setMasteredIds(updated);
    localStorage.setItem("lexiflow_mastered_idioms", JSON.stringify(updated));
  };

  // Reset all mastery statuses
  const handleResetProgress = () => {
    if (confirm("Apakah Anda yakin ingin mengulang semua progress penguasaan idiom? (Ini tidak akan mengurangi XP Anda)")) {
      setMasteredIds([]);
      localStorage.setItem("lexiflow_mastered_idioms", JSON.stringify([]));
    }
  };

  // Local Sentence Checker
  const runLocalCheck = () => {
    setIsEvaluating(true);
    setTimeout(() => {
      if (!userParagraph.trim()) {
        setEvaluationFeedback({
          status: "incorrect",
          feedback: "Silakan ketik paragraf atau kalimat Anda terlebih dahulu.",
        });
        setIsEvaluating(false);
        return;
      }

      // Check if any library idiom term is matched
      const foundIdioms = IDIOM_LIBRARY.filter((idiom) =>
        userParagraph.toLowerCase().includes(idiom.term.toLowerCase())
      );

      if (foundIdioms.length === 0) {
        setEvaluationFeedback({
          status: "incorrect",
          feedback: "Kami tidak mendeteksi adanya kata idiom dari daftar di atas dalam tulisan Anda. Periksa kembali ejaan idiom Anda (e.g. 'piece of cake', 'break a leg').",
        });
      } else {
        setEvaluationFeedback({
          status: "natural",
          feedback: `Bagus! Anda menyertakan idiom "${foundIdioms.map(i => i.term).join(", ")}" di dalam tulisan Anda. Secara struktur lokal tulisan Anda terdeteksi baik. Pasang Groq API Key di Pengaturan untuk mendapatkan review konteks naturalness penuh dari AI!`,
        });
      }
      setIsEvaluating(false);
    }, 700);
  };

  // AI Sentence Evaluator via Groq
  const runAICheck = async () => {
    if (!userParagraph.trim()) return;
    setIsEvaluating(true);
    setEvaluationFeedback(null);

    try {
      const apiKey = getGroqApiKey();
      const systemPrompt = `You are LexiFlow's Idioms and Stylistics Assessor.
The user is writing a short paragraph or sentence using one or more of the following idioms:
${IDIOM_LIBRARY.map(i => `- ${i.term}`).join("\n")}

Analyze if their usage of the idiom(s) is contextually correct, sounds like a natural native speaker, and is grammatically perfect.
Provide your response strictly in a JSON object format:
{
  "status": "natural" (if context & grammar are flawless) or "awkward" (if grammar is fine but idiom feels forced/unnatural in this context) or "incorrect" (if idiom is used completely wrong or there are major errors),
  "feedback": "Detailed encouraging explanation in Indonesian about why it sounds natural or how it feels forced.",
  "suggestions": "A fully polished alternative sentence or suggestion to make their English sound 100% natural, or leave empty if perfect."
}
Return ONLY valid JSON. No markdown wrappers.`;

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
            { role: "user", content: `Evaluate this text: "${userParagraph}"` }
          ],
          response_format: { type: "json_object" },
          temperature: 0.6
        }),
      });

      if (!response.ok) throw new Error("Groq connection error.");
      const data = await response.json();
      const parsed = JSON.parse(data.choices[0].message.content);
      setEvaluationFeedback(parsed);
    } catch (err) {
      console.error(err);
      setEvaluationFeedback({
        status: "incorrect",
        feedback: "Gagal terhubung dengan Groq AI. Menjalankan pencarian kecocokan lokal...",
      });
      setTimeout(() => runLocalCheck(), 1000);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-8 animate-fade-in">
      
      {/* Dynamic Flip Card CSS styling block */}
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

      {/* Bento Header */}
      <div className="glass-panel rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 rounded-full blur-3xl" />
        <div className="flex flex-col gap-2 z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-extrabold px-2.5 py-1 rounded bg-primary/10 text-primary border border-primary/20 tracking-wider">
              Idiomatic Expressions
            </span>
            <span className="flex items-center gap-1 text-[10px] uppercase font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">
              <Zap className="h-3 w-3 text-amber-500 fill-amber-500/20" /> +15 XP Per Mastery
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-slate-800">
            LexiFlow <span className="text-primary">Idiom Express</span>
          </h2>
          <p className="text-slate-500 font-semibold max-w-2xl text-sm leading-relaxed">
            Idiom adalah kunci rahasia agar Anda tidak terdengar kaku! Kuasai makna kiasan (*figurative*), visualisasi harfiah yang lucu (*literal*), serta sejarah unik di balik terciptanya ungkapan tersebut.
          </p>
        </div>
        
        {/* Mastery Overview Bento Card */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-card-border/60 flex items-center gap-4 shrink-0 shadow-sm z-10">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Progress Anda</span>
            <span className="text-2xl font-black text-slate-800">
              {masteredIds.length} <span className="text-xs text-slate-400 font-bold">/ {IDIOM_LIBRARY.length} Mastered</span>
            </span>
          </div>
          
          {masteredIds.length > 0 && (
            <button
              onClick={handleResetProgress}
              className="p-2 rounded-xl bg-white border border-card-border hover:border-rose-300 text-slate-400 hover:text-rose-500 transition-all cursor-pointer shadow-sm"
              title="Reset progress penguasaan"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Grid of Interactive 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {IDIOM_LIBRARY.map((item) => {
          const isFlipped = !!flippedCards[item.id];
          const isMastered = masteredIds.includes(item.id);

          return (
            <div
              key={item.id}
              onClick={() => toggleFlip(item.id)}
              className="h-[360px] perspective-1000 cursor-pointer group"
            >
              <div className={`w-full h-full relative transition-transform duration-700 preserve-3d ${
                isFlipped ? "rotate-y-180" : ""
              }`}>
                
                {/* CARD FRONT SIDE */}
                <div className="absolute w-full h-full backface-hidden rounded-2xl glass-card border border-card-border p-5 flex flex-col justify-between shadow-sm hover:border-primary/30 transition-all duration-300">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <Quote className="h-6 w-6 text-primary/30 rotate-180" />
                      
                      <button
                        onClick={(e) => handleToggleMaster(item.id, e)}
                        className={`px-3 py-1 rounded-full text-[10px] font-extrabold border transition-all flex items-center gap-1 ${
                          isMastered
                            ? "bg-emerald-500 text-white border-emerald-500"
                            : "bg-white text-slate-500 border-slate-300/60 hover:border-emerald-300 hover:bg-emerald-50/20"
                        }`}
                      >
                        {isMastered ? (
                          <>
                            <CheckCircle2 className="h-3 w-3 fill-white/10" />
                            <span>Mastered</span>
                          </>
                        ) : (
                          <>
                            <Zap className="h-2.5 w-2.5 text-amber-500 fill-amber-500/20" />
                            <span>Kuasai (+15)</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5 mt-2">
                      <h4 className="text-lg font-black text-slate-800 tracking-tight leading-snug">
                        {item.term}
                      </h4>
                      <p className="text-xs text-slate-400 font-semibold leading-relaxed mt-2 bg-slate-100 p-3 rounded-xl border border-slate-200/30">
                        <span className="text-[9px] block uppercase text-slate-400 font-black mb-1">Clue Visual:</span>
                        "{item.clue}"
                      </p>
                    </div>
                  </div>

                  <div className="text-[10px] text-center font-bold text-primary group-hover:underline">
                    Klik untuk melihat arti & asal-usul
                  </div>
                </div>

                {/* CARD BACK SIDE */}
                <div className="absolute w-full h-full backface-hidden rotate-y-180 rounded-2xl bg-white border border-card-border p-5 flex flex-col justify-between shadow-md">
                  <div className="flex flex-col gap-3.5 overflow-y-auto pr-1 max-h-[290px] text-left">
                    
                    {/* Figurative Meaning */}
                    <div className="flex flex-col gap-1">
                      <span className="text-[9px] font-black uppercase text-primary tracking-wider">Figurative Meaning (Arti Asli):</span>
                      <p className="text-xs font-bold text-slate-800 leading-relaxed">
                        {item.figurativeMeaning}
                      </p>
                    </div>

                    {/* Literal Meaning */}
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[9px] font-black uppercase text-amber-600 tracking-wider">Literal Meanings (Harfiah):</span>
                      <p className="text-[11px] font-semibold text-slate-500 leading-relaxed italic">
                        "{item.literalMeaning}"
                      </p>
                    </div>

                    {/* Etymology History */}
                    <div className="flex flex-col gap-1 bg-slate-50 p-2.5 rounded-lg border border-slate-200/40">
                      <span className="text-[9px] font-black uppercase text-slate-400 flex items-center gap-1">
                        <Info className="h-3 w-3 text-slate-400" />
                        Asal-usul Sejarah:
                      </span>
                      <p className="text-[10px] font-medium text-slate-600 leading-relaxed">
                        {item.etymology}
                      </p>
                    </div>

                    {/* Example sentence */}
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[9px] font-black uppercase text-slate-400">Contoh Kalimat:</span>
                      <p className="text-[11px] font-bold text-slate-700 leading-relaxed">
                        "{item.example}"
                      </p>
                    </div>

                  </div>

                  <div className="text-[9px] text-center font-bold text-slate-400 pt-2 border-t border-slate-100">
                    Klik kembali untuk membalik kartu
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* AI Context Evaluator Section */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-sm max-w-4xl mx-auto w-full mt-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 h-28 w-28 bg-primary/5 rounded-full blur-2xl" />
        
        <div className="flex flex-col gap-1 z-10">
          <h3 className="text-base font-black text-slate-800 flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            Interactive AI Idiom Evaluator
          </h3>
          <p className="text-xs text-slate-500 font-semibold leading-relaxed">
            Tulis sebuah cerita pendek atau beberapa kalimat bahasa Inggris yang menggabungkan satu atau lebih idiom dari kartu di atas. AI kami akan menganalisis kealamian penempatan idiom tersebut dalam tulisan Anda!
          </p>
        </div>

        <div className="flex flex-col gap-4 z-10">
          <textarea
            placeholder="Tulis tulisan Anda di sini... Contoh: 'Yesterday I was feeling a bit under the weather, but I had to burn the midnight oil to prepare for my math exam today. Thankfully, the exam was a piece of cake!'"
            value={userParagraph}
            onChange={(e) => setUserParagraph(e.target.value)}
            rows={4}
            className="w-full p-4 border border-slate-200 rounded-2xl text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary/50 font-semibold leading-relaxed"
          />

          <div className="flex items-center justify-end gap-3">
            {!hasApiKey && (
              <span className="text-[10px] text-amber-600 bg-amber-50 px-2.5 py-1 rounded border border-amber-200/50 font-bold flex items-center gap-1">
                <AlertCircle className="h-3 w-3 shrink-0" />
                Mode Lokal Aktif (Groq key kosong)
              </span>
            )}

            <button
              onClick={hasApiKey ? runAICheck : runLocalCheck}
              disabled={isEvaluating || !userParagraph.trim()}
              className="bg-primary hover:bg-primary-hover disabled:bg-slate-300 text-white font-extrabold text-xs px-6 py-3 rounded-xl transition-all shadow-md shadow-primary/10 flex items-center gap-2 cursor-pointer"
            >
              {isEvaluating ? (
                <>
                  <div className="h-3.5 w-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Mengevaluasi...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Evaluasi Tulisan Anda</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Feedback results panel */}
        {evaluationFeedback && (
          <div className={`p-5 rounded-2xl border flex gap-3.5 animate-fade-in ${
            evaluationFeedback.status === "natural"
              ? "bg-emerald-50/50 border-emerald-200 text-emerald-800"
              : evaluationFeedback.status === "awkward"
              ? "bg-amber-50/50 border-amber-200 text-amber-800"
              : "bg-rose-50/50 border-rose-200 text-rose-800"
          }`}>
            <div className="h-8 w-8 rounded-xl bg-white border border-inherit flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              {evaluationFeedback.status === "natural" ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : evaluationFeedback.status === "awkward" ? (
                <AlertCircle className="h-5 w-5 text-amber-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-rose-500" />
              )}
            </div>

            <div className="flex flex-col gap-2 text-xs font-semibold">
              <span className="font-extrabold uppercase text-[10px] tracking-wider">
                Status Keluwesan: {evaluationFeedback.status === "natural" ? "Natural / Luwes" : evaluationFeedback.status === "awkward" ? "Kurang Alami" : "Butuh Koreksi"}
              </span>
              
              <p className="leading-relaxed text-slate-700 font-medium">
                {evaluationFeedback.feedback}
              </p>

              {evaluationFeedback.suggestions && (
                <div className="mt-3 bg-white p-3 rounded-xl border border-slate-200/50">
                  <span className="text-[10px] block text-slate-400 font-bold uppercase">Rekomendasi Alternatif:</span>
                  <span className="text-slate-800 font-bold block mt-1 font-mono text-[11px] leading-relaxed">
                    {evaluationFeedback.suggestions}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
