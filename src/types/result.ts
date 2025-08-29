import { DimensionScores, DimensionTraits } from './question'

// 人格类型
export type PersonalityType = string; // 如 "MIET", "MESA" 等

// 人格分析结果
export interface PersonalityAnalysis {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  careerAdvice: string[];
  relationshipAdvice: string[];
}

// 完整测试结果
export interface TestResult {
  id: string;
  userId: string;
  timestamp: number;
  scores: DimensionScores;
  traits: DimensionTraits;
  personalityType: PersonalityType;
  analysis: PersonalityAnalysis;
}

// 测试进度
export interface TestProgress {
  currentQuestionIndex: number;
  totalQuestions: number;
  answers: any[];
  startTime: number;
  isCompleted: boolean;
}