import { Question } from "./types";

export const EMAIL_CONFIG = {
  FORMSPREE_ID: "xeeagrba",
  TEACHER_EMAIL: "orziyevogabek67@gmail.com",
};

export const TELEGRAM_CONFIG = {
  BOT_TOKEN: import.meta.env.VITE_TELEGRAM_BOT_TOKEN,
  CHAT_ID: import.meta.env.VITE_TELEGRAM_CHAT_ID,
};

export const PRONOUN_QUESTIONS: Question[] = [
  // --- GRAMMAR: FUTURE CONTINUOUS (MCQ: 15) ---
  {
    id: 1,
    type: "mcq",
    text: "At this time tomorrow, I ___ on the beach.",
    options: ["will be lying", "will lie", "am lying", "lie"],
    correctAnswer: "will be lying",
    explanation:
      "Future Continuous: kelajakda davom etayotgan harakatni bildiradi.",
  },
  {
    id: 2,
    type: "mcq",
    text: "She ___ dinner when you arrive.",
    options: ["will be cooking", "cooks", "will cook", "is cooking"],
    correctAnswer: "will be cooking",
    explanation: "Kelajakda ma'lum vaqtda davom etayotgan harakat.",
  },
  {
    id: 3,
    type: "mcq",
    text: "They ___ football at 5 PM tomorrow.",
    options: ["will be playing", "play", "will play", "are playing"],
    correctAnswer: "will be playing",
    explanation:
      "Future Continuous: kelajakdagi rejalashtirilgan davomiy harakat.",
  },
  {
    id: 4,
    type: "mcq",
    text: "I ___ TV when my friend calls.",
    options: ["will be watching", "watch", "will watch", "am watching"],
    correctAnswer: "will be watching",
    explanation:
      "Kelajakda boshqa harakat bilan parallel davom etayotgan harakat.",
  },
  {
    id: 5,
    type: "mcq",
    text: "At noon, we ___ lunch.",
    options: ["will be having", "have", "will have", "are having"],
    correctAnswer: "will be having",
    explanation: "Ma'lum vaqtda davom etayotgan kelajak harakati.",
  },
  {
    id: 6,
    type: "mcq",
    text: "He ___ the report all day tomorrow.",
    options: ["will be writing", "writes", "will write", "is writing"],
    correctAnswer: "will be writing",
    explanation: "Uzoq davom etadigan kelajak harakati.",
  },
  {
    id: 7,
    type: "mcq",
    text: "By this time next week, she ___ in Paris.",
    options: ["will be living", "lives", "will live", "is living"],
    correctAnswer: "will be living",
    explanation: "Kelajakdagi doimiy holatni bildiradi.",
  },
  {
    id: 8,
    type: "mcq",
    text: "We ___ for you at the airport.",
    options: ["will be waiting", "wait", "will wait", "are waiting"],
    correctAnswer: "will be waiting",
    explanation: "Kelajakda kutish harakatini bildiradi.",
  },
  {
    id: 9,
    type: "mcq",
    text: "The children ___ games in the park tomorrow afternoon.",
    options: ["will be playing", "play", "will play", "are playing"],
    correctAnswer: "will be playing",
    explanation: "Kelajakdagi o'yin-kulgi harakati.",
  },
  {
    id: 10,
    type: "mcq",
    text: "I ___ English lessons at this time next month.",
    options: ["will be taking", "take", "will take", "am taking"],
    correctAnswer: "will be taking",
    explanation: "Kelajakdagi dars olish jarayoni.",
  },
  {
    id: 11,
    type: "mcq",
    text: "They ___ the movie when we join them.",
    options: ["will be watching", "watch", "will watch", "are watching"],
    correctAnswer: "will be watching",
    explanation: "Boshqa harakat bilan parallel kelajak harakati.",
  },
  {
    id: 12,
    type: "mcq",
    text: "She ___ her homework all evening.",
    options: ["will be doing", "does", "will do", "is doing"],
    correctAnswer: "will be doing",
    explanation: "Kelajakdagi uzoq muddatli vazifa.",
  },
  {
    id: 13,
    type: "mcq",
    text: "At 8 AM, he ___ to work.",
    options: ["will be driving", "drives", "will drive", "is driving"],
    correctAnswer: "will be driving",
    explanation: "Kelajakdagi transport harakati.",
  },
  {
    id: 14,
    type: "mcq",
    text: "We ___ the concert tomorrow night.",
    options: ["will be attending", "attend", "will attend", "are attending"],
    correctAnswer: "will be attending",
    explanation: "Kelajakdagi tadbirga qatnashish.",
  },
  {
    id: 15,
    type: "mcq",
    text: "The team ___ the project next week.",
    options: [
      "will be completing",
      "completes",
      "will complete",
      "is completing",
    ],
    correctAnswer: "will be completing",
    explanation: "Kelajakdagi loyiha tugatish jarayoni.",
  },

  // --- GRAMMAR: FUTURE CONTINUOUS (TEXT INPUT: 5) ---
  {
    id: 16,
    type: "text",
    text: "Complete: At this time tomorrow, I ___ (sleep).",
    correctAnswer: "will be sleeping",
    explanation: "Future Continuous: will be + V-ing.",
  },
  {
    id: 17,
    type: "text",
    text: "Complete: She ___ (study) English at 7 PM.",
    correctAnswer: "will be studying",
    explanation: "Ma'lum vaqtdagi kelajak harakati.",
  },
  {
    id: 18,
    type: "text",
    text: "What is the Future Continuous form of 'run' for 'he'?",
    correctAnswer: "will be running",
    explanation: "He will be running.",
  },
  {
    id: 19,
    type: "text",
    text: "Complete: They ___ (travel) to Tashkent next month.",
    correctAnswer: "will be traveling",
    explanation: "Kelajakdagi sayohat jarayoni.",
  },
  {
    id: 20,
    type: "text",
    text: "Complete: We ___ (eat) dinner when you come.",
    correctAnswer: "will be eating",
    explanation: "Parallel kelajak harakati.",
  },

  // --- VOCABULARY: A2/B1 LEVEL (MCQ: 5) --- (PDFlardan olingan so'zlar)
  {
    id: 21,
    type: "mcq",
    text: "'Yetib kelmoq' ingliz tilida nima?",
    options: ["Borrow", "Arrive", "Decide", "Forget"],
    correctAnswer: "Arrive",
    explanation: "A2 daraja: arrive - yetib kelmoq.",
  },
  {
    id: 22,
    type: "mcq",
    text: "'Qarz olmoq' ingliz tilida nima?",
    options: ["Invite", "Borrow", "Learn", "Leave"],
    correctAnswer: "Borrow",
    explanation: "A2 daraja: borrow - qarz olmoq.",
  },
  {
    id: 23,
    type: "mcq",
    text: "'Improve' o'zbek tilida nima?",
    options: ["Yaxshilamoq", "Qaror qilmoq", "Tushuntirmoq", "Davom etmoq"],
    correctAnswer: "Yaxshilamoq",
    explanation: "B1 daraja: improve - yaxshilamoq.",
  },
  {
    id: 24,
    type: "mcq",
    text: "'Opportunity' o'zbek tilida nima?",
    options: ["Tajriba", "Imkoniyat", "Atrof-muhit", "Vaziyat"],
    correctAnswer: "Imkoniyat",
    explanation: "B1 daraja: opportunity - imkoniyat.",
  },
  {
    id: 25,
    type: "mcq",
    text: "'Successful' o'zbek tilida nima?",
    options: ["Muvaffaqiyatli", "Mas’uliyatli", "Mustaqil", "Mumkin"],
    correctAnswer: "Muvaffaqiyatli",
    explanation: "B1 daraja: successful - muvaffaqiyatli.",
  },

  // --- VOCABULARY: A2/B1 LEVEL (TEXT INPUT: 5) --- (PDFlardan olingan so'zlar)
  {
    id: 26,
    type: "text",
    text: "Translate to English: 'Tushuntirmoq'",
    correctAnswer: "Explain",
    explanation: "A2/B1 daraja: explain - tushuntirmoq.",
  },
  {
    id: 27,
    type: "text",
    text: "Translate to Uzbek: 'Practice'",
    correctAnswer: "Mashq qilmoq",
    explanation: "A2 daraja: practice - mashq qilmoq.",
  },
  {
    id: 28,
    type: "text",
    text: "Translate to English: 'Rivojlanmoq'",
    correctAnswer: "Develop",
    explanation: "B1 daraja: develop - rivojlanmoq.",
  },
  {
    id: 29,
    type: "text",
    text: "Translate to Uzbek: 'Advice'",
    correctAnswer: "Maslahat",
    explanation: "B1 daraja: advice - maslahat.",
  },
  {
    id: 30,
    type: "text",
    text: "Translate to English: 'Nihoyat'",
    correctAnswer: "Finally",
    explanation: "B1 daraja: finally - nihoyat.",
  },
];
