export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  color?: string;
  questions: Question[];
}

export interface QuizState {
  currentCategory: Category | null;
  currentQuestionIndex: number;
  userAnswers: Record<number, number>; // index -> choice index
  isFinished: boolean;
}
