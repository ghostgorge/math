export enum EducationLevel {
  JuniorHigh = '初中数学',
  HighSchool = '高中数学',
  University = '大学数学',
}

export enum ModelProvider {
  Gemini = 'Gemini',
  DeepSeek = 'DeepSeek',
}

export interface AppSettings {
  provider: ModelProvider;
  deepSeekKey: string;
}

export interface Topic {
  id: string;
  name: string;
  level: EducationLevel;
  concepts: string[];
}

export interface FormulaData {
  name: string;
  latex: string;
  explanation: string;
  example: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ViewMode = 'DASHBOARD' | 'LEARN' | 'QUIZ';

export interface MessageState {
  type: 'success' | 'error' | 'info';
  text: string;
}