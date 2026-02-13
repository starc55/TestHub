
export interface Question {
  id: number;
  text: string;
  type: 'mcq' | 'text';
  options?: string[]; // Only for MCQ
  correctAnswer: string;
  explanation: string;
}

export interface QuizResult {
  studentName: string;
  score: number;
  totalQuestions: number;
  answers: {
    questionId: number;
    questionText: string;
    selectedAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }[];
  submittedAt: string;
}

export enum AppState {
  WELCOME = 'WELCOME',
  QUIZ = 'QUIZ',
  RESULTS = 'RESULTS',
  SENDING = 'SENDING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}