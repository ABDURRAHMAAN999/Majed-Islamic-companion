export type QuizAudienceLevel = "kid" | "teen" | "elder";
export type QuizTopicKey = "salah" | "prophets-duas" | "quranic";

export interface QuizQuestionItem {
  id: string;
  number: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface QuizTopicMeta {
  key: QuizTopicKey;
  title: string;
  shortTitle: string;
  description: string;
  questionCount: number;
}

export const QUIZ_TOPICS: QuizTopicMeta[] = [
  {
    key: "salah",
    title: "Salah Quiz",
    shortTitle: "Salah",
    description: "20 questions on Salah postures, Rak'ahs, Wudu, and recitations.",
    questionCount: 20,
  },
  {
    key: "prophets-duas",
    title: "Prophets Duas Quiz",
    shortTitle: "Prophets Duas",
    description: "20 questions on supplications of the Prophets in the Quran.",
    questionCount: 20,
  },
  {
    key: "quranic",
    title: "Quranic Quiz",
    shortTitle: "Quranic Quiz",
    description: "20 questions on Surahs, verses, revelation, and Quranic facts.",
    questionCount: 20,
  },
];

export const ISLAMIC_QUIZ_BANK: Record<QuizTopicKey, QuizQuestionItem[]> = {
  "salah": [
    {
      "id": "salah-1",
      "number": 1,
      "question": "How many obligatory (Fard) Rak'ahs are in Fajr prayer?",
      "options": [
        "3 Rak'ahs",
        "4 Rak'ahs",
        "2 Rak'ahs"
      ],
      "correctIndex": 2,
      "hint": "Fajr is prayed in the morning before sunrise.",
      "explanation": "Fajr has two obligatory Rak'ahs."
    },
    {
      "id": "salah-2",
      "number": 2,
      "question": "What is the opening phrase 'Allahu Akbar' at the start of Salah called?",
      "options": [
        "Takbirat al-Ihram",
        "Tahiyyah",
        "Tasbih"
      ],
      "correctIndex": 0,
      "hint": "Said while raising hands to shoulder or ear level.",
      "explanation": "Takbirat al-Ihram marks entering the state of Salah."
    },
    {
      "id": "salah-3",
      "number": 3,
      "question": "Which Surah is recited in every Rak'ah of Salah?",
      "options": [
        "Al-Falaq",
        "Al-Fatihah",
        "Al-Ikhlas"
      ],
      "correctIndex": 1,
      "hint": "The opening chapter of the Quran.",
      "explanation": "Reciting Surah Al-Fatihah is essential in every Rak'ah."
    },
    {
      "id": "salah-4",
      "number": 4,
      "question": "What do you bow down and place your hands on your knees for?",
      "options": [
        "Ruku",
        "Sujood",
        "Jalsah"
      ],
      "correctIndex": 0,
      "hint": "Bowing with a straight back.",
      "explanation": "In Ruku, your back is level and hands hold the knees."
    },
    {
      "id": "salah-5",
      "number": 5,
      "question": "What do you say three times while bowing in Ruku?",
      "options": [
        "Sami'allahu liman hamidah",
        "Subhana Rabbiyal 'Azeem",
        "Subhana Rabbiyal A'la"
      ],
      "correctIndex": 1,
      "hint": "Glorifying Allah as the Most Great.",
      "explanation": "'Subhana Rabbiyal 'Azeem' honors Allah's greatness in bowing."
    },
    {
      "id": "salah-6",
      "number": 6,
      "question": "What do you say when rising from Ruku?",
      "options": [
        "Sami'allahu liman hamidah",
        "Assalamu Alaikum",
        "Allahu Akbar"
      ],
      "correctIndex": 0,
      "hint": "Followed by 'Rabbana lakal hamd'.",
      "explanation": "Allah hears whoever praises Him."
    },
    {
      "id": "salah-7",
      "number": 7,
      "question": "Which posture has forehead, nose, palms, knees, and toes touching the floor?",
      "options": [
        "Qadah (Sitting)",
        "Sujood (Prostration)",
        "Qiyam (Standing)"
      ],
      "correctIndex": 1,
      "hint": "The closest position to Allah.",
      "explanation": "Sujood brings humility and closeness to Allah."
    },
    {
      "id": "salah-8",
      "number": 8,
      "question": "What is commonly recited in Sujood?",
      "options": [
        "Subhana Rabbiyal A'la",
        "Subhana Rabbiyal 'Azeem",
        "At-Tahiyyat"
      ],
      "correctIndex": 0,
      "hint": "Exalting Allah as the Most High.",
      "explanation": "'Subhana Rabbiyal A'la' praises Allah in prostration."
    },
    {
      "id": "salah-9",
      "number": 9,
      "question": "How many obligatory (Fard) Rak'ahs are in Dhuhr prayer?",
      "options": [
        "4 Rak'ahs",
        "2 Rak'ahs",
        "3 Rak'ahs"
      ],
      "correctIndex": 0,
      "hint": "The midday prayer.",
      "explanation": "Dhuhr has 4 Fard Rak'ahs."
    },
    {
      "id": "salah-10",
      "number": 10,
      "question": "How many obligatory (Fard) Rak'ahs are in Asr prayer?",
      "options": [
        "2 Rak'ahs",
        "4 Rak'ahs",
        "3 Rak'ahs"
      ],
      "correctIndex": 1,
      "hint": "The late afternoon prayer.",
      "explanation": "Asr consists of 4 Fard Rak'ahs."
    },
    {
      "id": "salah-11",
      "number": 11,
      "question": "How many obligatory (Fard) Rak'ahs are in Maghrib prayer?",
      "options": [
        "2 Rak'ahs",
        "3 Rak'ahs",
        "4 Rak'ahs"
      ],
      "correctIndex": 1,
      "hint": "Prayed right after sunset.",
      "explanation": "Maghrib has 3 Fard Rak'ahs."
    },
    {
      "id": "salah-12",
      "number": 12,
      "question": "How many obligatory (Fard) Rak'ahs are in Isha prayer?",
      "options": [
        "4 Rak'ahs",
        "2 Rak'ahs",
        "3 Rak'ahs"
      ],
      "correctIndex": 0,
      "hint": "The night prayer.",
      "explanation": "Isha has 4 Fard Rak'ahs."
    },
    {
      "id": "salah-13",
      "number": 13,
      "question": "What is required before starting Salah to be in a state of purity?",
      "options": [
        "Qunut",
        "Wudu (Ablution)",
        "Athan"
      ],
      "correctIndex": 1,
      "hint": "Washing face, arms, wiping head, washing feet.",
      "explanation": "Wudu purifies the worshipper before Salah."
    },
    {
      "id": "salah-14",
      "number": 14,
      "question": "Which direction do Muslims face during Salah?",
      "options": [
        "South",
        "North",
        "The Ka'bah (Qiblah)"
      ],
      "correctIndex": 2,
      "hint": "Located in Makkah.",
      "explanation": "Facing the Qiblah aligns all worshippers toward the Ka'bah."
    },
    {
      "id": "salah-15",
      "number": 15,
      "question": "What is the call announcing that prayer time has begun?",
      "options": [
        "Khutbah",
        "Adhan",
        "Iqamah"
      ],
      "correctIndex": 1,
      "hint": "Called out aloud before prayers.",
      "explanation": "The Adhan calls believers to Salah."
    },
    {
      "id": "salah-16",
      "number": 16,
      "question": "What is the call right before standing to start the prayer?",
      "options": [
        "Iqamah",
        "Qunut",
        "Adhan"
      ],
      "correctIndex": 0,
      "hint": "Starts with 'Qad qamatis-salah'.",
      "explanation": "The Iqamah signals the immediate start of the prayer."
    },
    {
      "id": "salah-17",
      "number": 17,
      "question": "What is recited while sitting in the final posture before greeting?",
      "options": [
        "Ayat al-Kursi",
        "At-Tahiyyat (Tashahhud)",
        "Surah Al-Mulk"
      ],
      "correctIndex": 1,
      "hint": "Begins with 'At-tahiyyatu lillahi...'.",
      "explanation": "Tashahhud is recited while sitting in prayer."
    },
    {
      "id": "salah-18",
      "number": 18,
      "question": "How do you conclude Salah?",
      "options": [
        "Turning head right then left saying 'Assalamu Alaikum wa Rahmatullah'",
        "Clapping twice",
        "Sitting silently without greeting"
      ],
      "correctIndex": 0,
      "hint": "Offering peace to the right and left.",
      "explanation": "Turning right and left with Salaam concludes the prayer."
    },
    {
      "id": "salah-19",
      "number": 19,
      "question": "What is the short sitting pause between two Sujoods called?",
      "options": [
        "Qiyam",
        "Ruku",
        "Jalsah"
      ],
      "correctIndex": 2,
      "hint": "Sitting briefly between prostrations.",
      "explanation": "Jalsah separates the two prostrations in each Rak'ah."
    },
    {
      "id": "salah-20",
      "number": 20,
      "question": "What is performing Salah together in a row called?",
      "options": [
        "Jama'ah (Congregation)",
        "Sawm",
        "Zakat"
      ],
      "correctIndex": 0,
      "hint": "Standing shoulder-to-shoulder behind an Imam.",
      "explanation": "Congregational Salah builds unity and discipline."
    }
  ],
  "prophets-duas": [
    {
      "id": "duas-1",
      "number": 1,
      "question": "Which Prophet said 'Rabbi zidni ilma' (My Lord, increase me in knowledge)?",
      "options": [
        "Prophet Sulaiman (AS)",
        "Prophet Yusuf (AS)",
        "Prophet Muhammad (SAW)"
      ],
      "correctIndex": 2,
      "hint": "Found in Surah Taha (20:114).",
      "explanation": "Allah instructed seeking increase in beneficial knowledge."
    },
    {
      "id": "duas-2",
      "number": 2,
      "question": "Which Prophet and his son prayed 'Rabbana taqabbal minna' while building the Ka'bah?",
      "options": [
        "Prophet Ibrahim & Prophet Ismail (AS)",
        "Prophet Musa & Prophet Harun (AS)",
        "Prophet Adam & Prophet Nuh (AS)"
      ],
      "correctIndex": 0,
      "hint": "Surah Al-Baqarah (2:127).",
      "explanation": "They asked Allah to accept their righteous work."
    },
    {
      "id": "duas-3",
      "number": 3,
      "question": "What did Prophet Adam (AS) and Hawwa say after making a mistake in Paradise?",
      "options": [
        "Rabbi la tadharni fardan...",
        "Hasbunallahu wa ni'mal wakeel",
        "Rabbana zalamna anfusana..."
      ],
      "correctIndex": 2,
      "hint": "Surah Al-A'raf (7:23).",
      "explanation": "A heartfelt supplication of repentance and mercy."
    },
    {
      "id": "duas-4",
      "number": 4,
      "question": "Which Prophet prayed 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin' inside the whale?",
      "options": [
        "Prophet Ibrahim (AS)",
        "Prophet Yunus (AS)",
        "Prophet Ayyub (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah Al-Anbiya (21:87).",
      "explanation": "Known as the dua of Dhun-Nun in distress."
    },
    {
      "id": "duas-5",
      "number": 5,
      "question": "Which Prophet prayed 'Rabbi inni massaniyad-durru wa anta arhamur-rahimin' during severe illness?",
      "options": [
        "Prophet Nuh (AS)",
        "Prophet Yaqub (AS)",
        "Prophet Ayyub (AS)"
      ],
      "correctIndex": 2,
      "hint": "Surah Al-Anbiya (21:83).",
      "explanation": "He turned to Allah's mercy with patience."
    },
    {
      "id": "duas-6",
      "number": 6,
      "question": "Which Prophet prayed 'Rabbi ishrah li sadri wa yassir li amri' before facing Pharaoh?",
      "options": [
        "Prophet Dawud (AS)",
        "Prophet Isa (AS)",
        "Prophet Musa (AS)"
      ],
      "correctIndex": 2,
      "hint": "Surah Taha (20:25-26).",
      "explanation": "Asking for calm confidence, ease in speech, and clarity."
    },
    {
      "id": "duas-7",
      "number": 7,
      "question": "Which Prophet prayed 'Rabbi la tadharni fardan wa anta khayrul-warithin' asking for an heir?",
      "options": [
        "Prophet Lut (AS)",
        "Prophet Zakariya (AS)",
        "Prophet Hud (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah Al-Anbiya (21:89).",
      "explanation": "Allah blessed him with Yahya (AS)."
    },
    {
      "id": "duas-8",
      "number": 8,
      "question": "Which Prophet said 'Rabbij'alni muqimas-salati wa min dhurriyati'?",
      "options": [
        "Prophet Salih (AS)",
        "Prophet Shu'ayb (AS)",
        "Prophet Ibrahim (AS)"
      ],
      "correctIndex": 2,
      "hint": "Surah Ibrahim (14:40).",
      "explanation": "Praying for steadfastness in Salah for oneself and offspring."
    },
    {
      "id": "duas-9",
      "number": 9,
      "question": "Which Prophet prayed 'Rabbi awzi'ni an ashkura ni'mataka...' after reaching maturity?",
      "options": [
        "Prophet Nuh (AS)",
        "Prophet Sulaiman (AS)",
        "Prophet Yusuf (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah An-Naml (27:19).",
      "explanation": "Asking to stay grateful for Allah's blessings."
    },
    {
      "id": "duas-10",
      "number": 10,
      "question": "Which Prophet prayed for safety on the ark 'Bismillahi majreha wa mursaha'?",
      "options": [
        "Prophet Ibrahim (AS)",
        "Prophet Nuh (AS)",
        "Prophet Musa (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah Hud (11:41).",
      "explanation": "In the name of Allah is its sailing and its anchoring."
    },
    {
      "id": "duas-11",
      "number": 11,
      "question": "Which Prophet prayed 'Innawafaqtu rabbana...' / 'Fa-innama a'lamu...' or 'Rabbis-sijnu ahabbu ilayya'?",
      "options": [
        "Prophet Harun (AS)",
        "Prophet Idris (AS)",
        "Prophet Yusuf (AS)"
      ],
      "correctIndex": 2,
      "hint": "Surah Yusuf (12:33).",
      "explanation": "Choosing moral integrity over sin."
    },
    {
      "id": "duas-12",
      "number": 12,
      "question": "Which Prophet prayed for a companion 'Wa ashrikhu fi amri' (and share my task with him)?",
      "options": [
        "Prophet Adam (AS) for Sheeth (AS)",
        "Prophet Ibrahim (AS) for Lut (AS)",
        "Prophet Musa (AS) for Harun (AS)"
      ],
      "correctIndex": 2,
      "hint": "Surah Taha (20:32).",
      "explanation": "Asking for brotherly support in a great mission."
    },
    {
      "id": "duas-13",
      "number": 13,
      "question": "Which Prophet prayed 'Rabbana la taj'alna fitnatan lil-qawmiz-zalimin'?",
      "options": [
        "Prophet Musa (AS)",
        "Prophet Yusuf (AS)",
        "Prophet Isa (AS)"
      ],
      "correctIndex": 0,
      "hint": "Surah Yunus (10:85).",
      "explanation": "Asking not to be made a trial for oppressors."
    },
    {
      "id": "duas-14",
      "number": 14,
      "question": "Which Prophet prayed 'Rabbana afrigh 'alayna sabran wa tawaffana muslimin'?",
      "options": [
        "Prophet Sulaiman (AS)",
        "The magicians who believed in Musa (AS)",
        "Prophet Nuh (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah Al-A'raf (7:126).",
      "explanation": "Praying for patience and dying in submission."
    },
    {
      "id": "duas-15",
      "number": 15,
      "question": "Which Prophet prayed 'Rabbi hab li hukman wa alhiqni bis-salihin'?",
      "options": [
        "Prophet Dawud (AS)",
        "Prophet Ibrahim (AS)",
        "Prophet Isa (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah Ash-Shu'ara (26:83).",
      "explanation": "Asking for wisdom and joining the righteous."
    },
    {
      "id": "duas-16",
      "number": 16,
      "question": "Which Prophet prayed 'Rabbi hab li minal-salihin' (My Lord, grant me a righteous son)?",
      "options": [
        "Prophet Lut (AS)",
        "Prophet Hud (AS)",
        "Prophet Ibrahim (AS)"
      ],
      "correctIndex": 2,
      "hint": "Surah As-Saffat (37:100).",
      "explanation": "Followed by glad tidings of a gentle boy."
    },
    {
      "id": "duas-17",
      "number": 17,
      "question": "Which Prophet prayed 'Rabbi najjini wa ahli mimma ya'malun'?",
      "options": [
        "Prophet Salih (AS)",
        "Prophet Shu'ayb (AS)",
        "Prophet Lut (AS)"
      ],
      "correctIndex": 2,
      "hint": "Surah Ash-Shu'ara (26:169).",
      "explanation": "Seeking rescue for family from wrongdoing."
    },
    {
      "id": "duas-18",
      "number": 18,
      "question": "Which Prophet prayed 'Rabbana itmam lana nurana waghfir lana' in Quranic supplication style?",
      "options": [
        "Prophet Yusuf (AS)",
        "Prophet Nuh (AS)",
        "Believers echoing Prophet-led guidance (Surah At-Tahrim)"
      ],
      "correctIndex": 2,
      "hint": "Surah At-Tahrim (66:8).",
      "explanation": "Asking Allah to perfect our light and forgive us."
    },
    {
      "id": "duas-19",
      "number": 19,
      "question": "Which Prophet prayed 'Rabbana hab lana min azwajina wa dhurriyatina qurrata a'yun'?",
      "options": [
        "Prophet Isa (AS)",
        "The righteous servants of Ar-Rahman (Surah Al-Furqan)",
        "Prophet Musa (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah Al-Furqan (25:74).",
      "explanation": "Asking for comfort and righteousness in family."
    },
    {
      "id": "duas-20",
      "number": 20,
      "question": "Which Prophet asked for protection from harm in his words 'A'udhu billahi an akuna minal-jahilin'?",
      "options": [
        "Prophet Ibrahim (AS)",
        "Prophet Musa (AS)",
        "Prophet Yusuf (AS)"
      ],
      "correctIndex": 1,
      "hint": "Surah Al-Baqarah (2:67).",
      "explanation": "Seeking refuge from ignorance."
    }
  ],
  "quranic": [
    {
      "id": "quran-1",
      "number": 1,
      "question": "How many Surahs (chapters) are in the Holy Quran?",
      "options": [
        "120 Surahs",
        "99 Surahs",
        "114 Surahs"
      ],
      "correctIndex": 2,
      "hint": "From Surah Al-Fatihah to Surah An-Nas.",
      "explanation": "There are 114 Surahs in the Quran."
    },
    {
      "id": "quran-2",
      "number": 2,
      "question": "What is the first Surah in the Quran?",
      "options": [
        "Al-Baqarah",
        "An-Nas",
        "Al-Fatihah"
      ],
      "correctIndex": 2,
      "hint": "Known as The Opening.",
      "explanation": "Surah Al-Fatihah opens the Quran."
    },
    {
      "id": "quran-3",
      "number": 3,
      "question": "What is the last Surah in the Quran?",
      "options": [
        "Al-Falaq",
        "Al-Ikhlas",
        "An-Nas"
      ],
      "correctIndex": 2,
      "hint": "Seeking refuge in the Lord of humankind.",
      "explanation": "Surah An-Nas is the 114th Surah."
    },
    {
      "id": "quran-4",
      "number": 4,
      "question": "What is the longest Surah in the Quran?",
      "options": [
        "An-Nisa",
        "Al-Baqarah",
        "Al-Imran"
      ],
      "correctIndex": 1,
      "hint": "Surah 2 of the Quran.",
      "explanation": "Surah Al-Baqarah has 286 verses."
    },
    {
      "id": "quran-5",
      "number": 5,
      "question": "Which Surah is equal to one-third of the Quran in reward?",
      "options": [
        "Al-Kawthar",
        "Al-Ikhlas",
        "Al-Asr"
      ],
      "correctIndex": 1,
      "hint": "Affirms the pure oneness of Allah.",
      "explanation": "Reciting Surah Al-Ikhlas carries great virtue."
    },
    {
      "id": "quran-6",
      "number": 6,
      "question": "Which short Surah mentions time ('Wal-'asr') and reminds us of faith and good deeds?",
      "options": [
        "Quraysh",
        "Al-Ma'un",
        "Al-Asr"
      ],
      "correctIndex": 2,
      "hint": "Three short verses about true loss and success.",
      "explanation": "Surah Al-Asr highlights time, faith, good deeds, truth, and patience."
    },
    {
      "id": "quran-7",
      "number": 7,
      "question": "Which Surah is the shortest in the Quran (3 verses)?",
      "options": [
        "Al-Kawthar",
        "Al-Masad",
        "Al-Falaq"
      ],
      "correctIndex": 0,
      "hint": "Begins with 'Inna a'taynakal-kawthar'.",
      "explanation": "Surah Al-Kawthar is the shortest Surah."
    },
    {
      "id": "quran-8",
      "number": 8,
      "question": "What is the language of the original Quran?",
      "options": [
        "Hebrew",
        "Persian",
        "Arabic"
      ],
      "correctIndex": 2,
      "hint": "Revealed in clear Arabic.",
      "explanation": "The Quran was revealed in Arabic."
    },
    {
      "id": "quran-9",
      "number": 9,
      "question": "In which month was the Quran first revealed?",
      "options": [
        "Shawwal",
        "Muharram",
        "Ramadan"
      ],
      "correctIndex": 2,
      "hint": "The month of fasting and revelation.",
      "explanation": "The Quran began to be revealed in Ramadan."
    },
    {
      "id": "quran-10",
      "number": 10,
      "question": "Which angel brought the revelation of the Quran to Prophet Muhammad (SAW)?",
      "options": [
        "Israfil (AS)",
        "Jibreel (AS)",
        "Mika'il (AS)"
      ],
      "correctIndex": 1,
      "hint": "The trustworthy spirit of revelation.",
      "explanation": "Angel Jibreel (AS) delivered Allah's revelation."
    },
    {
      "id": "quran-11",
      "number": 11,
      "question": "What is the famous verse of the Throne in Surah Al-Baqarah called?",
      "options": [
        "Ayat ad-Dayn",
        "Ayat al-Kursi",
        "Ayat an-Nur"
      ],
      "correctIndex": 1,
      "hint": "Surah Al-Baqarah, verse 255.",
      "explanation": "Ayat al-Kursi describes Allah's supreme power and knowledge."
    },
    {
      "id": "quran-12",
      "number": 12,
      "question": "Which two Surahs are together called 'Al-Mu'awwidhatayn' (the two refuge Surahs)?",
      "options": [
        "Al-Fatihah and Al-Baqarah",
        "Al-Falaq and An-Nas",
        "Al-Kafirun and An-Nasr"
      ],
      "correctIndex": 1,
      "hint": "The final two Surahs of the Quran.",
      "explanation": "Al-Falaq and An-Nas are recited for protection."
    },
    {
      "id": "quran-13",
      "number": 13,
      "question": "Which Surah is named after a small insect/ant?",
      "options": [
        "An-Naml",
        "An-Nahl",
        "Al-Ankabut"
      ],
      "correctIndex": 0,
      "hint": "Features Prophet Sulaiman (AS).",
      "explanation": "Surah An-Naml means 'The Ant'."
    },
    {
      "id": "quran-14",
      "number": 14,
      "question": "Which Surah is named after the bee?",
      "options": [
        "Al-Fil",
        "Al-Baqarah",
        "An-Nahl"
      ],
      "correctIndex": 2,
      "hint": "Mentions honey and natural guidance.",
      "explanation": "Surah An-Nahl means 'The Bee'."
    },
    {
      "id": "quran-15",
      "number": 15,
      "question": "What does the Arabic word 'Quran' mean?",
      "options": [
        "That which is read or recited",
        "The history scroll",
        "The book of maps"
      ],
      "correctIndex": 0,
      "hint": "Comes from the root to read/recite.",
      "explanation": "Quran means 'Recitation'."
    },
    {
      "id": "quran-16",
      "number": 16,
      "question": "Which Surah begins with 'Iqra' (Read/Recite) in its first revelation?",
      "options": [
        "Al-Muzzammil",
        "Al-Muddathir",
        "Al-'Alaq"
      ],
      "correctIndex": 2,
      "hint": "The first verses revealed in Cave Hira.",
      "explanation": "Surah Al-'Alaq (96:1-5) contains the earliest revealed verses."
    },
    {
      "id": "quran-17",
      "number": 17,
      "question": "Which Surah is commonly recited on Fridays for protection from trials (Fitnah)?",
      "options": [
        "Al-Kahf",
        "Ar-Rahman",
        "Ya-Sin"
      ],
      "correctIndex": 0,
      "hint": "Surah 18 of the Quran.",
      "explanation": "Many Muslims read Surah Al-Kahf on Fridays."
    },
    {
      "id": "quran-18",
      "number": 18,
      "question": "Which Surah repeats the question 'Fabi-ayyi ala'i Rabbikuma tukadhdhiban'?",
      "options": [
        "Al-Mulk",
        "Al-Waqiah",
        "Ar-Rahman"
      ],
      "correctIndex": 2,
      "hint": "Highlights Allah's countless favors.",
      "explanation": "Surah Ar-Rahman celebrates Allah's mercy and creations."
    },
    {
      "id": "quran-19",
      "number": 19,
      "question": "Which Surah has 30 verses and is often recited before sleeping for protection?",
      "options": [
        "Al-Mulk",
        "Ad-Duha",
        "Al-Fajr"
      ],
      "correctIndex": 0,
      "hint": "Surah 67 of the Quran.",
      "explanation": "Surah Al-Mulk is known for interceding for its reader."
    },
    {
      "id": "quran-20",
      "number": 20,
      "question": "What is a single verse of the Quran called?",
      "options": [
        "Ayah",
        "Juz",
        "Ruku"
      ],
      "correctIndex": 0,
      "hint": "Plural is Ayat.",
      "explanation": "Each verse in the Quran is called an Ayah."
    }
  ]
};