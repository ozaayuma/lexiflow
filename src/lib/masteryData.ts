export interface GrammarTopic {
  id: string;
  title: string;
  desc: string;
  translation: string;
  formula?: string;
  example: string;
}

export interface MnemonicItem {
  id: string;
  name: string;
  badge: string;
  shortDesc: string;
  detailedFormula: string;
  breakdown: Array<{ char: string; word: string; desc: string }>;
  example: string;
}

export const GRAMMAR_DATA: Record<"a1a2" | "b1b2" | "c1c2", GrammarTopic[]> = {
  a1a2: [
    {
      id: "a1-1",
      title: "1. Personal Pronouns (Kata Ganti Orang)",
      desc: "Personal pronouns serve as the subject of a verb, representing specific people or items.",
      translation: "(Kata ganti orang berfungsi sebagai subjek kata kerja, mewakili orang atau benda tertentu).",
      formula: "I, You, They, We, He, She, It",
      example: "He (Dia Laki-laki) walks to school. They (Mereka) enjoy reading books."
    },
    {
      id: "a1-2",
      title: "2. To Be Verbs (am, is, are)",
      desc: "Verbs that link the subject to adjectives, nouns, or locations in present states.",
      translation: "(Kata kerja bantu yang menghubungkan subjek dengan kata sifat, kata benda, atau lokasi dalam kondisi saat ini).",
      formula: "I + am | He/She/It + is | You/They/We + are",
      example: "I am a scholar. She is in London. We are happy."
    },
    {
      id: "a1-3",
      title: "3. Simple Present Tense (Habits & Facts)",
      desc: "Used to express daily routines, habits, general truths, and static states.",
      translation: "(Digunakan untuk menyatakan rutinitas harian, kebiasaan, kebenaran umum, dan kondisi tetap).",
      formula: "Subject + Verb-1 (-s/es for He/She/It)",
      example: "He plays guitar every evening. Water boils at 100 degrees Celsius."
    },
    {
      id: "a1-4",
      title: "4. Simple Past Tense (Past Actions)",
      desc: "Indicates actions that were completed at a specific time in the past.",
      translation: "(Menunjukkan tindakan yang telah selesai dilakukan pada waktu tertentu di masa lalu).",
      formula: "Subject + Verb-2 (Regular/Irregular)",
      example: "We dined at an Italian bistro yesterday. She went to London last year."
    },
    {
      id: "a1-5",
      title: "5. Simple Future Tense (Plans & Promises)",
      desc: "Expresses actions that will occur in the future, decisions made at the moment, or predictions.",
      translation: "(Menyatakan tindakan yang akan terjadi di masa depan, keputusan spontan, atau prediksi).",
      formula: "Subject + will + Verb-Base",
      example: "I will secure my airline tickets tomorrow. It will rain this afternoon."
    },
    {
      id: "a1-6",
      title: "6. Subject-Verb Agreement",
      desc: "The rule that singular subjects require singular verbs, and plural subjects require plural verbs.",
      translation: "(Aturan bahwa subjek tunggal membutuhkan kata kerja tunggal, dan subjek jamak membutuhkan kata kerja jamak).",
      formula: "Singular Subj + Verb-s | Plural Subj + Verb-Base",
      example: "The dog barks at night. The dogs bark at night."
    },
    {
      id: "a1-7",
      title: "7. Plural & Singular Nouns",
      desc: "Differentiating between one item (singular) and more than one item (plural).",
      translation: "(Membedakan antara satu benda [tunggal] dan lebih dari satu benda [jamak]).",
      formula: "Nouns + -s/-es | Irregular changes (e.g. child -> children)",
      example: "I have one book and three pens. He has two children."
    },
    {
      id: "a1-8",
      title: "8. Countable & Uncountable Nouns",
      desc: "Countable nouns can be counted individually; uncountable nouns cannot be split into individual parts.",
      translation: "(Kata benda yang dapat dihitung secara individu vs benda yang tidak dapat dihitung satu per satu).",
      formula: "Countable: many/few | Uncountable: much/little",
      example: "There are five apples (countable). I need some water (uncountable)."
    },
    {
      id: "a1-9",
      title: "9. Articles (A, An, The)",
      desc: "'A/An' are indefinite articles for non-specific singular items; 'The' is definite for specific items.",
      translation: "('A/An' digunakan untuk benda tunggal umum; 'The' digunakan untuk benda spesifik yang sudah diketahui).",
      formula: "A + consonant sound | An + vowel sound | The + specific noun",
      example: "I saw a university. He ate an apple. The book on the table is mine."
    },
    {
      id: "a1-10",
      title: "10. Possessive Adjectives",
      desc: "Words used to show ownership or possession of a noun.",
      translation: "(Kata yang diletakkan sebelum kata benda untuk menunjukkan kepemilikan).",
      formula: "my, your, his, her, its, our, their + Noun",
      example: "This is my jacket. Her older brother lives in Boston."
    },
    {
      id: "a1-11",
      title: "11. Demonstrative Pronouns",
      desc: "Used to point to specific things near or far in distance or time.",
      translation: "(Kata ganti penunjuk untuk menerangkan posisi dekat atau jauh dari suatu benda).",
      formula: "This/These (Near) | That/Those (Far)",
      example: "This apple is sweet. Those stars in the sky are beautiful."
    },
    {
      id: "a1-12",
      title: "12. Adjectives of Quality",
      desc: "Describe the nature, state, or quality of a noun.",
      translation: "(Kata sifat untuk menggambarkan kondisi, sifat, atau kualitas dari suatu kata benda).",
      formula: "Adjective + Noun | Subject + To Be + Adjective",
      example: "He is an eloquent speaker. The red toy car is small."
    },
    {
      id: "a1-13",
      title: "13. Basic Prepositions of Place",
      desc: "Words that show the position or location of a noun.",
      translation: "(Kata depan untuk menerangkan posisi atau lokasi keberadaan suatu benda).",
      formula: "in (inside) | on (on top of surface) | at (specific point)",
      example: "The key is in the bag. The book is on the table. She is at the library."
    },
    {
      id: "a1-14",
      title: "14. Basic Prepositions of Time",
      desc: "Words used to clarify when an event occurred.",
      translation: "(Kata depan untuk menerangkan kapan suatu kejadian terjadi).",
      formula: "in + month/year | on + day/date | at + specific hour",
      example: "In July, In 2026. On Monday, On May 31st. At 9:00 AM."
    },
    {
      id: "a1-15",
      title: "15. Question Words (5W1H)",
      desc: "Words used to formulate open-ended questions.",
      translation: "(Kata tanya yang digunakan untuk membuat pertanyaan terbuka guna mencari informasi).",
      formula: "Who (person), What (thing), Where (place), When (time), Why (reason), How (manner)",
      example: "Where does Alex live? What is your daily routine?"
    },
    {
      id: "a1-16",
      title: "16. Adverbs of Frequency",
      desc: "Indicate how often an action takes place.",
      translation: "(Kata keterangan untuk menyatakan seberapa sering suatu tindakan dilakukan).",
      formula: "Subject + Adverb + Verb | Subject + To Be + Adverb",
      example: "He always wakes up at 6:30 AM. They are usually polite."
    },
    {
      id: "a1-17",
      title: "17. Imperative Sentences",
      desc: "Used to give direct commands, instructions, advice, or requests.",
      translation: "(Kalimat perintah yang digunakan untuk memberi instruksi, nasehat, atau larangan langsung).",
      formula: "Verb-Base + Object | Don't + Verb-Base",
      example: "Open the door, please. Don't touch that hot pan."
    },
    {
      id: "a1-18",
      title: "18. Coordinating Conjunctions (And, But, Or)",
      desc: "Basic words used to link individual words, phrases, or short sentences.",
      translation: "(Kata hubung dasar untuk menyambungkan kata, frasa, atau kalimat pendek).",
      formula: "and (addition) | but (contrast) | or (choice)",
      example: "I like black coffee and toast. I want to travel, but my ticket expired."
    },
    {
      id: "a1-19",
      title: "19. There is / There are",
      desc: "Used to declare the existence or presence of something in a location.",
      translation: "(Digunakan untuk menyatakan keberadaan atau adanya suatu benda di suatu tempat).",
      formula: "There is + singular noun | There are + plural noun",
      example: "There is a boutique hotel nearby. There are three pens in my bag."
    },
    {
      id: "a1-20",
      title: "20. Can / Can't (Ability & Permission)",
      desc: "Expresses physical/mental ability or seeking permission to do something.",
      translation: "(Menyatakan kemampuan fisik/mental seseorang atau meminta izin kasual).",
      formula: "Subject + can/cannot + Verb-Base",
      example: "I can play acoustic guitar. Can I sit next to you?"
    }
  ],
  b1b2: [
    {
      id: "b1-1",
      title: "1. Present Perfect Tense",
      desc: "Expresses actions that occurred at an unspecific past time but have direct results in the present.",
      translation: "(Menyatakan tindakan di masa lalu yang waktunya tidak spesifik namun berdampak langsung pada saat ini).",
      formula: "Subject + have/has + Verb-3",
      example: "I have visited London three times. He has finished his homework."
    },
    {
      id: "b1-2",
      title: "2. Passive Voice (Fokus Tindakan)",
      desc: "Used when the focus is on the action itself rather than the person performing it.",
      translation: "(Digunakan ketika fokus kalimat ditekankan pada tindakan itu sendiri, bukan pada pelaku tindakan).",
      formula: "Subject (Recipient) + To Be + Verb-3",
      example: "The premium dashboard was designed by Alex. My flights were booked."
    },
    {
      id: "b1-3",
      title: "3. Modal Verbs of Advice & Obligation",
      desc: "Expresses advisory suggestions or strict requirements.",
      translation: "(Kata bantu untuk mengungkapkan nasehat bersahabat atau kewajiban mutlak).",
      formula: "should (advice) | must/have to (obligation)",
      example: "You should study vocabulary daily. We must configure the Groq key first."
    },
    {
      id: "b1-4",
      title: "4. Past Continuous Tense",
      desc: "Indicates an action that was ongoing in the past when it was interrupted by another action.",
      translation: "(Menunjukkan tindakan yang sedang berlangsung di masa lalu ketika disela oleh kejadian lain).",
      formula: "Subject + was/were + Verb-ing | interrupted by Simple Past",
      example: "I was sleeping when the alarm rang. They were playing football when it rained."
    },
    {
      id: "b1-5",
      title: "5. Relative Clauses (Who, Which, That)",
      desc: "Provide essential or extra information about a noun without starting a new sentence.",
      translation: "(Menghubungkan dua klausa untuk memberi keterangan tambahan tentang orang atau benda).",
      formula: "who (people) | which/that (things) | whose (possession)",
      example: "Sarah is the teacher who works at the school. This is the book which Alex wrote."
    },
    {
      id: "b1-6",
      title: "6. First Conditional (Real Future Possibility)",
      desc: "Talks about real, highly possible future conditions and their realistic outcomes.",
      translation: "(Membahas tentang pengandaian di masa depan yang sangat mungkin terjadi dan hasil nyatanya).",
      formula: "If + Simple Present , Subject + will + Verb-Base",
      example: "If it rains tomorrow, we will stay at home. If I study hard, I will pass the IELTS."
    },
    {
      id: "b1-7",
      title: "7. Second Conditional (Hypothetical / Unreal)",
      desc: "Talks about imaginary, hypothetical, or highly unlikely conditions in the present/future.",
      translation: "(Membahas pengandaian khayalan atau situasi yang tidak realistis terjadi di masa kini/depan).",
      formula: "If + Simple Past , Subject + would + Verb-Base",
      example: "If I won the lottery, I would buy a boutique hotel. If I were you, I would study harder."
    },
    {
      id: "b1-8",
      title: "8. Comparative & Superlative Adjectives",
      desc: "Used to compare differences between two objects (comparative) or describe the extreme limit (superlative).",
      translation: "(Membandingkan perbedaan sifat antara dua benda atau menyatakan tingkat ter- / paling).",
      formula: "adj-er / more adj (comparative) | the adj-est / the most adj (superlative)",
      example: "This hotel is cheaper than that one. The Burj Khalifa is the tallest building."
    },
    {
      id: "b1-9",
      title: "9. Used to & Would (Past Habits)",
      desc: "Describe past habits, states, or routines that are no longer true in the present.",
      translation: "(Menggambarkan kebiasaan, kondisi tetap, atau rutinitas masa lalu yang kini tidak lagi dilakukan).",
      formula: "Subject + used to + Verb-Base (states & actions) | would (actions only)",
      example: "I used to live in Seattle. In summer, we would swim in the lake every day."
    },
    {
      id: "b1-10",
      title: "10. Gerunds vs Infinitives",
      desc: "Certain verbs are followed by an -ing form (gerund), while others require a to + verb form (infinitive).",
      translation: "(Kata kerja tertentu wajib diikuti bentuk -ing, sedangkan kata kerja lainnya wajib diikuti to+verb).",
      formula: "enjoy/avoid + Verb-ing | plan/decide + to + Verb-Base",
      example: "I enjoy playing acoustic guitar. I decided to study IELTS writing."
    },
    {
      id: "b1-11",
      title: "11. Reported Speech (Indirect Statements)",
      desc: "Used to report or summarize what someone else said, shifting the tenses backward.",
      translation: "(Melaporkan kembali apa yang dikatakan orang lain secara tidak langsung dengan memundurkan tenses).",
      formula: "Present -> Past | Past -> Past Perfect | will -> would",
      example: "Alex said: 'I live in Seattle' -> Alex said that he lived in Seattle."
    },
    {
      id: "b1-12",
      title: "12. Adverbs of Manner",
      desc: "Explain how an action is performed, usually formed by adding -ly to adjectives.",
      translation: "(Kata keterangan untuk menerangkan bagaimana suatu cara tindakan dilakukan).",
      formula: "Adjective + -ly (e.g. quick -> quickly)",
      example: "She writes beautifully. He spoke eloquently during the interview."
    },
    {
      id: "b1-13",
      title: "13. Present Perfect Continuous",
      desc: "Focuses on the duration of an action that started in the past and is still continuing in the present.",
      translation: "(Menitikberatkan pada durasi tindakan yang dimulai di masa lalu dan masih terus berjalan hingga kini).",
      formula: "Subject + have/has + been + Verb-ing",
      example: "I have been writing code for three hours. She has been waiting since morning."
    },
    {
      id: "b1-14",
      title: "14. Past Perfect Tense",
      desc: "Clarifies that one action in the past was fully completed before another action occurred.",
      translation: "(Menegaskan bahwa suatu tindakan di masa lalu telah selesai sebelum kejadian masa lalu lainnya terjadi).",
      formula: "Subject + had + Verb-3 | occurred before Simple Past",
      example: "By the time I arrived, the train had left. I had booked the hotel before we traveled."
    },
    {
      id: "b1-15",
      title: "15. Reflexive Pronouns",
      desc: "Used when the subject and the object of a verb refer to the exact same person or thing.",
      translation: "(Digunakan ketika subjek dan objek kalimat merujuk pada orang atau benda yang sama).",
      formula: "myself, yourself, himself, herself, itself, ourselves, themselves",
      example: "I cut myself while cooking. He prepared the entire presentation himself."
    },
    {
      id: "b1-16",
      title: "16. Zero Conditional (General Truths)",
      desc: "Talks about facts, scientific laws, or general rules that are always true.",
      translation: "(Membahas tentang hukum sains, fakta ilmiah, atau kebenaran umum yang selalu terjadi).",
      formula: "If + Simple Present , Simple Present",
      example: "If you heat ice, it melts. If you boil water, it turns to steam."
    },
    {
      id: "b1-17",
      title: "17. Defining vs Non-Defining Clauses",
      desc: "Defining clauses provide essential meaning; non-defining clauses provide extra, ignorable information enclosed in commas.",
      translation: "(Klausa pembatas memberi info esensial; klausa non-pembatas memberi info tambahan diapit koma).",
      formula: "Defining: no commas | Non-Defining: , relative pronoun ,",
      example: "The boy who stole my pen left. Sarah, who is an English teacher, lives in Seattle."
    },
    {
      id: "b1-18",
      title: "18. Quantifiers (Much, Many, Few, Little)",
      desc: "Specify quantity; 'many/few' are for countable nouns, while 'much/little' are for uncountable nouns.",
      translation: "(Menerangkan jumlah; 'many/few' untuk benda dapat dihitung, 'much/little' untuk tidak dapat dihitung).",
      formula: "many/few + Countable | much/little + Uncountable",
      example: "There are few options left. We don't have much time."
    },
    {
      id: "b1-19",
      title: "19. Question Tags",
      desc: "Short questions attached to the end of statements to seek confirmation.",
      translation: "(Pertanyaan pendek di akhir kalimat untuk mencari konfirmasi [artinya: bukan? / kan?]).",
      formula: "Positive Statement + , + Negative Tag? | Negative Statement + , + Positive Tag?",
      example: "You live in Seattle, don't you? She isn't a teacher, is she?"
    },
    {
      id: "b1-20",
      title: "20. Expressing Preferences (Would Rather / Prefer)",
      desc: "State choices or preferences between multiple activities or items.",
      translation: "(Menyatakan pilihan atau preferensi kesukaan antara dua kegiatan/benda).",
      formula: "prefer + Noun/Verb-ing + to | would rather + Verb-Base + than",
      example: "I prefer coffee to tea. I would rather stay in boutique hotels than camp."
    }
  ],
  c1c2: [
    {
      id: "c1-1",
      title: "1. Mixed Conditionals",
      desc: "Connect a hypothetical past action or decision with its ongoing consequence in the present.",
      translation: "(Menghubungkan tindakan/keputusan pengandaian di masa lalu dengan konsekuensi nyata di masa kini).",
      formula: "If + Past Perfect (Had V3) , Would + Verb-Base",
      example: "If I had secured my key yesterday, I would be practicing roleplay right now."
    },
    {
      id: "c1-2",
      title: "2. Grammar Inversion",
      desc: "Reversing the subject and the auxiliary verb after negative or limiting adverbs for dramatic emphasis.",
      translation: "(Membalikkan posisi subjek dan kata kerja bantu setelah kata keterangan negatif/pembatas untuk penekanan dramatis).",
      formula: "Negative/Limiting Adverb (Rarely/Seldom) + Aux + Subj + Verb",
      example: "Rarely have I heard such an eloquent graduation speech. Seldom do we see such layout precision."
    },
    {
      id: "c1-3",
      title: "3. Subjunctive Mood",
      desc: "Used to express demands, urgencies, requirements, or crucial recommendations.",
      translation: "(Digunakan untuk menyatakan desakan, kepentingan mendesak, atau rekomendasi krusial).",
      formula: "It is vital/essential that + Subject + Verb-Base (no -s/es or past forms)",
      example: "It is imperative that policymakers implement stringent regulations immediately."
    },
    {
      id: "c1-4",
      title: "4. Cleft Sentences (Focusing Structures)",
      desc: "Splitting a single clause into two parts to put immense focus on a specific piece of information.",
      translation: "(Membelah satu klausa kalimat menjadi dua bagian untuk memusatkan fokus penuh pada informasi penting).",
      formula: "What Subject + Verb + is/was + focused item | It is + focused item + that",
      example: "What we need is algorithmic transparency. It was Rosalind Franklin who compiled the critical X-ray data."
    },
    {
      id: "c1-5",
      title: "5. Third Conditional (Regrets about Past)",
      desc: "Discusses imaginary outcomes of completely unreal past situations that did not happen.",
      translation: "(Membahas penyesalan atau hasil khayalan dari situasi masa lalu yang sama sekali tidak terjadi).",
      formula: "If + Past Perfect (had V3) , Subject + would have + Verb-3",
      example: "If we had run the test earlier, we would have discovered the styling bug."
    },
    {
      id: "c1-6",
      title: "6. Future Perfect & Continuous",
      desc: "State actions that will be fully completed or ongoing up to a specific milestone in the future.",
      translation: "(Menyatakan tindakan yang akan selesai atau sedang berjalan hingga titik waktu tertentu di masa depan).",
      formula: "will have + Verb-3 (Perfect) | will have been + Verb-ing (Continuous)",
      example: "By next year, I will have mastered C2 English. In July, I will have been coding for five years."
    },
    {
      id: "c1-7",
      title: "7. Order of Adjectives (OSASCOMP)",
      desc: "The absolute, strict grammatical order in which multiple adjectives must be stacked before a noun.",
      translation: "(Urutan tata bahasa mutlak untuk menumpuk banyak kata sifat secara berurutan sebelum kata benda utama).",
      formula: "Opinion, Size, Age, Shape, Color, Origin, Material, Purpose + Noun",
      example: "She wore a beautiful (O) tiny (S) ancient (A) round (S) black (C) Italian (O) leather (M) riding (P) jacket."
    },
    {
      id: "c1-8",
      title: "8. Ellipsis and Substitution",
      desc: "Omitting redundant words or replacing them with short markers to maintain sophisticated flow.",
      translation: "(Menghilangkan kata berulang atau menggantinya dengan penanda pendek demi keluwesan sastra).",
      formula: "e.g. omitting 'to go' -> 'I want to' | replacing nouns with 'one/ones'",
      example: "A: 'Are you going to the gallery?' B: 'I hope to (ellipsis).' I prefer the dark-blue jacket to the red one (substitution)."
    },
    {
      id: "c1-9",
      title: "9. Participle Clauses",
      desc: "Adverbial clauses reduced using participles to express active reasons, times, or conditions efficiently.",
      translation: "(Mengecilkan klausa keterangan memakai kata kerja berakhiran -ing atau V3 untuk efisiensi kalimat).",
      formula: "Verb-ing (active reason) | Verb-3 (passive condition)",
      example: "Realizing the key was blank (active), I opened settings. Damaged by the fire (passive), the scrolls were lost."
    },
    {
      id: "c1-10",
      title: "10. Double Comparatives",
      desc: "Express cause-and-effect relationships showing that as one variable changes, another changes proportionally.",
      translation: "(Menunjukkan hubungan sebab-akibat di mana perubahan satu variabel memicu perubahan variabel lain).",
      formula: "The + comparative ... , the + comparative ...",
      example: "The more you practice conversational roleplay, the more eloquent you become."
    },
    {
      id: "c1-11",
      title: "11. Advanced Modals of Speculation",
      desc: "Deduce past situations with high confidence or strong logical reasoning.",
      translation: "(Melakukan deduksi atau menarik kesimpulan logis yang kuat tentang peristiwa di masa lalu).",
      formula: "must have V3 (sure positive) | can't have V3 (sure negative) | might have V3 (possible)",
      example: "She must have passed the test; she was chuffed. He can't have written the essay; he was asleep."
    },
    {
      id: "c1-12",
      title: "12. Nominal Clauses",
      desc: "Clauses that function entirely as nouns, acting as subjects or objects of main verbs.",
      translation: "(Klausa utuh yang bertindak sepenuhnya sebagai kata benda, baik sebagai subjek atau objek utama).",
      formula: "That-clause | Wh-clause | Whether-clause",
      example: "What Eratosthenes calculated was Earth's circumference. That the library burned remains a tragedy."
    },
    {
      id: "c1-13",
      title: "13. Hedging & Vague Language",
      desc: "Softening academic claims or statements to sound highly professional, polite, and cautious.",
      translation: "(Memperhalus klaim akademis agar terdengar sangat profesional, sopan, dan berhati-hati).",
      formula: "It appears/seems that | arguably | is believed to | conceivably",
      example: "The implementation appears to be successful. The solar grid is arguably stymied by prolonged winter."
    },
    {
      id: "c1-14",
      title: "14. Preposed Adverbials",
      desc: "Fronting adverbial phrases to the very start of the sentence to shift dramatic narrative focus.",
      translation: "(Meletakkan frasa keterangan di awal kalimat untuk menggeser fokus cerita/narasi sastra).",
      formula: "Adverbial of Place/Time + Verb + Subject",
      example: "Into the dark-slate night flew the drone. Under the dry garden lay the ancient scrolls."
    },
    {
      id: "c1-15",
      title: "15. Advanced Concession Clauses",
      desc: "Presents contrasts using sophisticated markers that show unexpected results.",
      translation: "(Menyajikan pertentangan kontras tingkat tinggi yang menunjukkan hasil tidak terduga).",
      formula: "albeit | notwithstanding | even so | much as",
      example: "He passed the IELTS, albeit with a lower speaking band than expected. The regulations, notwithstanding the cost, are vital."
    },
    {
      id: "c1-16",
      title: "16. Inverted Conditionals",
      desc: "Replacing 'if' in formal writing by inverting the auxiliary verb to the front.",
      translation: "(Menghilangkan kata 'if' dalam penulisan formal dengan memutar kata kerja bantu ke depan).",
      formula: "Had I + V3 (3rd) | Were I to + V1 (2nd) | Should you + V1 (1st)",
      example: "Had I known the key was missing, I would have set it. Should you require assistance, call the server."
    },
    {
      id: "c1-17",
      title: "17. Rhetorical Parallelism",
      desc: "Constructing symmetric sentence layouts to project massive persuasion and aesthetic elegance in speech.",
      translation: "(Menyusun struktur kalimat simetris untuk memproyeksikan daya bujuk yang kuat dalam orasi).",
      formula: "Matching grammatical structures across successive clauses",
      example: "Appreciating the juxtaposition of themes, and mastering the deployment of devices, is true C2 mastery."
    },
    {
      id: "c1-18",
      title: "18. Noun Complement Clauses",
      desc: "Clauses introduced by 'that' that directly define or complement abstract nouns like idea, fact, belief.",
      translation: "(Klausa penjelas yang diawali kata 'that' untuk melengkapi kata benda abstrak).",
      formula: "Noun (fact/idea/rumor) + that-clause",
      example: "The fact that glaciers cover ten percent of Earth is staggering. The rumor that he slayed was true."
    },
    {
      id: "c1-19",
      title: "19. Negative and Limiting Adverbs",
      desc: "Emphasize extreme rarity or limitations in formal contexts, always requiring inversion.",
      translation: "(Menekankan kelangkaan ekstrem dalam konteks formal, wajib memicu pembalikan subjek).",
      formula: "Scarcely / Seldom / Hardley / Under no circumstances + inversion",
      example: "Scarcely had the speaker sat down when the crowd burst into applause. Under no circumstances must key be leaked."
    },
    {
      id: "c1-20",
      title: "20. Stylistic and Semantic Drift",
      desc: "Mastering the fluid evolution of vocabulary, registering shifts from archaic prose to modern colloquialisms.",
      translation: "(Menguasai pergeseran makna kosakata secara fleksibel, dari prosa kuno hingga bahasa gaul kekinian).",
      formula: "Juxtaposition of archaic meanings and modern registers",
      example: "Understanding that 'fancy' shifted from a mental faculty to romantic desire is core semantic mastery."
    }
  ]
};

export const MNEMONICS_DATA: Record<"a1a2" | "b1b2" | "c1c2", MnemonicItem[]> = {
  a1a2: [
    {
      id: "m-shoes",
      name: "He, She, It Loves 'S'",
      badge: "Simple Present Verb Endings",
      shortDesc: "Third-person singular pronouns always require a verb ending in -s or -es. (Kata ganti orang ketiga tunggal selalu membutuhkan kata kerja berakhiran -s atau -es).",
      detailedFormula: "Subject (He / She / It / Singular noun) + Verb-s/es",
      breakdown: [
        { char: "He", word: "speaks", desc: "e.g. He speaks fluent English. (Contoh: Dia berbicara bahasa Inggris dengan fasih)." },
        { char: "She", word: "writes", desc: "e.g. She writes short stories. (Contoh: Dia menulis cerita pendek)." },
        { char: "It", word: "works", desc: "e.g. The laptop works perfectly. (Contoh: Laptop itu bekerja dengan sempurna)." }
      ],
      example: "Ingat! Selalu tambahkan akhiran 's' pada kata kerja saat berbicara tentang satu orang/benda ketiga tunggal dalam kondisi masa kini."
    },
    {
      id: "m-mints",
      name: "M.I.N.T.S. (Capitalization)",
      badge: "Huruf Kapital Instan",
      shortDesc: "Learn exactly when to capitalize letters in standard English text. (Pelajari kapan tepatnya harus menggunakan huruf kapital dalam teks bahasa Inggris standar).",
      detailedFormula: "Panduan menulis huruf besar tanpa salah.",
      breakdown: [
        { char: "M", word: "Months & Days", desc: "Months and days are always capitalized. (e.g. Monday, July). (Nama bulan dan hari selalu ditulis dengan huruf kapital)." },
        { char: "I", word: "The pronoun 'I'", desc: "The personal pronoun 'I' is ALWAYS capitalized. (e.g. I am a coder). (Kata ganti orang 'I' (Saya) SELALU berhuruf kapital)." },
        { char: "N", word: "Names & Places", desc: "Proper nouns like names, countries, cities. (e.g. Alex, Indonesia, London). (Kata benda khusus seperti nama orang, negara, kota)." },
        { char: "T", word: "Titles of books/jobs", desc: "Professional titles and titles of creative works. (e.g. Dr., Professor, Harry Potter). (Gelar profesional dan judul karya tulis/kreatif)." },
        { char: "S", word: "Start of a sentence", desc: "The very first letter of any complete sentence is always capitalized. (Huruf pertama dari kalimat lengkap selalu menggunakan huruf kapital)." }
      ],
      example: "Gunakan M.I.N.T.S. untuk memindai tulisan Anda dan memastikan semua huruf besar diletakkan pada posisi yang benar."
    },
    {
      id: "m-be",
      name: "AM-IS-ARE Partner Match",
      badge: "Basic To Be Matching",
      shortDesc: "Never mismatch the subject and its helper verb again. (Jangan pernah salah memasangkan subjek dan kata kerja bantu 'To Be' lagi).",
      detailedFormula: "Subj (I) -> AM | Subj (He/She/It) -> IS | Subj (You/They/We) -> ARE",
      breakdown: [
        { char: "I", word: "AM", desc: "e.g. 'I am early.' Only I matches AM." },
        { char: "S", word: "IS (Singular)", desc: "Singular pronoun/noun gets IS. e.g. 'She is ready.'" },
        { char: "P", word: "ARE (Plural)", desc: "Plural pronoun/noun gets ARE. e.g. 'They are here.'" }
      ],
      example: "Ingat akronim I.S.P (I-Am, Singular-Is, Plural-Are) untuk menyelaraskan To Be secara kilat."
    },
    {
      id: "m-prep",
      name: "Segitiga Preposisi",
      badge: "In, On, At Visual Model",
      shortDesc: "A visual inverted triangle to organize prepositions of time and place. (Segitiga terbalik visual untuk mengatur penggunaan kata depan waktu dan tempat).",
      detailedFormula: "IN (Broad) -> ON (Medium) -> AT (Specific)",
      breakdown: [
        { char: "IN", word: "General / Big", desc: "Years, countries, cities. e.g. In 2026, In London." },
        { char: "ON", word: "Specific days/streets", desc: "Days, dates, road names. e.g. On Monday, On Baker Street." },
        { char: "AT", word: "Specific times/spots", desc: "Hours, addresses. e.g. At 9:00 AM, At 221B Baker St." }
      ],
      example: "Visualisasikan segitiga terbalik: bagian atas yang lebar adalah IN, tengah adalah ON, dan ujung terkecil di bawah adalah AT."
    }
  ],
  b1b2: [
    {
      id: "m-fanboys",
      name: "F.A.N.B.O.Y.S.",
      badge: "Coordinating Conjunctions",
      shortDesc: "The seven essential conjunctions used to connect two independent clauses. (Tujuh kata hubung penting yang digunakan untuk menghubungkan dua klausa independen).",
      detailedFormula: "Clause 1 + , + Conjunction + Clause 2",
      breakdown: [
        { char: "F", word: "For", desc: "Explains reason/purpose (similar to 'because'). (e.g. I drank tea, for I was tired). (Menjelaskan alasan/tujuan - mirip dengan 'karena')." },
        { char: "A", word: "And", desc: "Adds one element to another. (e.g. He likes reading, and he enjoys writing). (Menambahkan satu elemen ke elemen lainnya)." },
        { char: "N", word: "Nor", desc: "Presents a second negative alternative. (e.g. She doesn't eat meat, nor does she drink milk). (Menyajikan alternatif negatif kedua)." },
        { char: "B", word: "But", desc: "Presents an opposing contrast. (e.g. I wanted to travel, but my ticket expired). (Menyajikan pertentangan kontras)." },
        { char: "O", word: "Or", desc: "Presents a choice or alternative. (e.g. Would you prefer coffee, or do you want tea?). (Menyajikan pilihan atau alternatif)." },
        { char: "Y", word: "Yet", desc: "Presents an unexpected contrast (similar to 'but'). (e.g. The test was difficult, yet he passed). (Menyajikan pertentangan tidak terduga)." },
        { char: "S", word: "So", desc: "Presents a result or effect. (e.g. The rain started, so we brought umbrellas). (Menyajikan hasil atau akibat)." }
      ],
      example: "Gunakan koma (,) tepat sebelum menuliskan salah satu dari kata hubung FANBOYS saat menggabungkan dua kalimat utuh."
    },
    {
      id: "m-inonat",
      name: "Preposisi Segitiga (IN, ON, AT)",
      badge: "Prepositions of Time & Place",
      shortDesc: "A simple visual model from broad to highly specific parameters. (Model visual sederhana dari cakupan luas hingga parameter yang sangat spesifik).",
      detailedFormula: "Segitiga Terbalik: IN (Luas) -> ON (Sedang) -> AT (Sangat Spesifik)",
      breakdown: [
        { char: "IN", word: "General / Big", desc: "Time: Centuries, Years, Months. Place: Countries, Cities, Rooms. (e.g. In 2026, In London). (Umum / Besar. Waktu: Abad, Tahun, Bulan. Tempat: Negara, Kota, Ruangan)." },
        { char: "ON", word: "Medium / Specific", desc: "Time: Days, Dates. Place: Streets, Avenues, Surfaces. (e.g. On Monday, On the table, On Baker Street). (Sedang / Spesifik. Waktu: Hari, Tanggal. Tempat: Jalan, Permukaan)." },
        { char: "AT", word: "Specific / Small", desc: "Time: Hours, exact moments. Place: Exact addresses, specific points. (e.g. At 9:00 AM, At 221B Baker St). (Sangat Spesifik / Kecil. Waktu: Jam, momen tepat. Tempat: Alamat lengkap, titik tertentu)." }
      ],
      example: "Visualisasikan sebagai corong: IN untuk cakupan luas, ON untuk yang lebih spesifik, dan AT untuk ketepatan titik koordinat terkecil."
    },
    {
      id: "m-perfect",
      name: "T.H.R.E.E. (Present Perfect)",
      badge: "Present Perfect Triggers",
      shortDesc: "Remember the core elements of the Present Perfect Tense. (Ingat elemen inti Present Perfect Tense secara mudah).",
      detailedFormula: "Subject + Have/Has + Verb-3 (Past Participle)",
      breakdown: [
        { char: "T", word: "Time Unspecified", desc: "The exact action time is never stated. e.g. 'I have traveled.'" },
        { char: "H", word: "Have / Has", desc: "The auxiliary helpers. e.g. 'He has' | 'They have'." },
        { char: "R", word: "Recent results", desc: "Action is complete but results hit now. e.g. 'I have lost keys (can't enter).'" },
        { char: "E", word: "Experience states", desc: "Declaring lifetime counts. e.g. 'I have visited NY three times.'" },
        { char: "E", word: "Effects", desc: "Direct relevance to current ongoing discussion." }
      ],
      example: "Gunakan akronim T.H.R.E.E. untuk mengingat kapan Anda harus menyusun kalimat menggunakan Present Perfect."
    },
    {
      id: "m-report",
      name: "B.A.C.K. (Reported Speech)",
      badge: "Reported Speech Tense Shift",
      shortDesc: "Understand the backward shift of tenses in reported speech. (Pahami mundurnya tenses dalam kalimat tidak langsung).",
      detailedFormula: "Direct Speech -> Shift Backward -> Indirect Speech",
      breakdown: [
        { char: "B", word: "Backward Shift", desc: "All present tenses shift backward one step into past forms." },
        { char: "A", word: "Auxiliary change", desc: "will becomes would, can becomes could, may becomes might." },
        { char: "C", word: "Changes in time", desc: "'today' becomes 'that day' | 'yesterday' becomes 'the day before'." },
        { char: "K", word: "Keep pronouns linked", desc: "Align pronouns logically. e.g. 'I' shifts to 'he/she' based on speaker." }
      ],
      example: "Ingat B.A.C.K. saat merubah kutipan langsung orang lain menjadi cerita tidak langsung."
    }
  ],
  c1c2: [
    {
      id: "m-osascomp",
      name: "O.S.A.S.C.O.M.P.",
      badge: "Order of Multiple Adjectives",
      shortDesc: "The strict, subconscious grammatical sequence for stacking adjectives in English. (Urutan tata bahasa mutlak di alam bawah sabar untuk menyusun kata sifat dalam bahasa Inggris).",
      detailedFormula: "Urutan mutlak sebelum kata benda utama.",
      breakdown: [
        { char: "O", word: "Opinion", desc: "Subjective view (e.g. beautiful, cheap, delicious, lovely). (Pandangan subjektif/opini)." },
        { char: "S", word: "Size", desc: "Physical dimension (e.g. big, tiny, colossal, massive). (Dimensi fisik/ukuran)." },
        { char: "A", word: "Age", desc: "Era or age (e.g. old, ancient, modern, youthful). (Era atau usia)." },
        { char: "S", word: "Shape", desc: "Physical form (e.g. round, square, triangular). (Bentuk fisik)." },
        { char: "C", word: "Color", desc: "Hue (e.g. blue, dark-slate, metallic). (Warna)." },
        { char: "O", word: "Origin", desc: "Where it comes from (e.g. Italian, French, Indonesian). (Asal negara/tempat)." },
        { char: "M", word: "Material", desc: "What it is made of (e.g. leather, silk, titanium). (Bahan dasar pembuatannya)." },
        { char: "P", word: "Purpose", desc: "What it is used for (e.g. riding, sleeping, swimming). (Tujuan penggunaan)." }
      ],
      example: "Sebutkan: 'A beautiful (O) old (A) round (S) black (C) Italian (O) leather (M) riding (P) jacket.' Penutur asli akan langsung tahu jika urutan ini dibalik!"
    },
    {
      id: "m-mixed",
      name: "C.A.U.S.E. (Mixed Conditionals)",
      badge: "Mixed Conditionals Mapping",
      shortDesc: "Connect past decisions with current present realities. (Hubungkan keputusan masa lalu dengan realitas masa kini).",
      detailedFormula: "If + Past Perfect (had V3) [Past Cause] , Would + Verb-Base [Present Effect]",
      breakdown: [
        { char: "C", word: "Cause in past", desc: "An imaginary action that did or did not happen. e.g. 'If I had studied...'" },
        { char: "A", word: "Asymmetric time", desc: "Linking two different time zones (past cause + present result)." },
        { char: "U", word: "Unreal condition", desc: "Hypothetical scenario contrary to actual facts." },
        { char: "S", word: "State now", desc: "The current impact. e.g. '...I would be fluent now.'" },
        { char: "E", word: "Effect present", desc: "Direct ongoing present result." }
      ],
      example: "Bandingkan: 'If I had secured my key yesterday (past cause), I would be practicing roleplay right now (present effect).'"
    },
    {
      id: "m-invert",
      name: "H.W.S. Inversion Rule",
      badge: "Inverted Conditionals Formula",
      shortDesc: "Ditch 'if' in formal writing by placing helper verbs first. (Hilangkan 'if' dengan menempatkan kata kerja bantu di depan).",
      detailedFormula: "HAD I + V3 | WERE I TO + V1 | SHOULD YOU + V1",
      breakdown: [
        { char: "H", word: "HAD (3rd Conditional)", desc: "Replaces past perfect 'if'. e.g. 'Had I known, I would have called.'" },
        { char: "W", word: "WERE (2nd Conditional)", desc: "Replaces imaginary present 'if'. e.g. 'Were I you, I would take that.'" },
        { char: "S", word: "SHOULD (1st Conditional)", desc: "Replaces highly possible 'if'. e.g. 'Should you need help, ask me.'" }
      ],
      example: "Menghilangkan kata 'if' memberikan sentuhan orasi yang sangat formal dan elegan, cocok untuk esai akademik IELTS Band 7.0-9.0."
    },
    {
      id: "m-cleft",
      name: "W.I.T. Cleft Focus",
      badge: "Cleft Sentence Blueprint",
      shortDesc: "Splitting sentences to put maximum focus on one key detail. (Membelah kalimat untuk memusatkan fokus maksimum pada satu detail utama).",
      detailedFormula: "WHAT I NEED IS... | IT WAS X THAT...",
      breakdown: [
        { char: "W", word: "WHAT-clefts", desc: "Start with what-clause. e.g. 'What I enjoy is black coffee.'" },
        { char: "I", word: "IT-clefts", desc: "Start with it-clause. e.g. 'It was Alex who wrote the code.'" },
        { char: "T", word: "Target highlighting", desc: "Pushes the most important information to the front of the clause." }
      ],
      example: "Cleft sentence membelah kalimat standard ('I want clean grids') menjadi dramatis ('What I want is clean grids')."
    }
  ]
};
