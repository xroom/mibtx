// 人格维度枚举
export enum PersonalityDimension {
  MOTIVATION = 'motivation',    // 动机倾向 (M)
  INFORMATION = 'information',  // 信息处理 (I)  
  BEHAVIOR = 'behavior',       // 行为表现 (B)
  THINKING = 'thinking'        // 思维模式 (T)
}

// 人格特质类型
export interface DimensionTraits {
  motivation: 'internal' | 'external';      // 内驱 vs 外驱
  information: 'intuitive' | 'sensing';     // 直觉 vs 感知
  behavior: 'proactive' | 'adaptive';       // 主动 vs 适应
  thinking: 'logical' | 'emotional';        // 逻辑 vs 情感
}

// 题目选项
export interface QuestionOption {
  id: string;
  text: string;
  score: number;
  trait: string;
}

// 题目接口
export interface Question {
  id: number;
  text: string;
  dimension: PersonalityDimension;
  trait: string;
  options: QuestionOption[];
  weight: number;
}

// 用户答案
export interface Answer {
  questionId: number;
  optionId: string;
  score: number;
  trait: string;
  dimension: PersonalityDimension;
}

// 维度得分
export interface DimensionScores {
  motivation: {
    internal: number;
    external: number;
  };
  information: {
    intuitive: number;
    sensing: number;
  };
  behavior: {
    proactive: number;
    adaptive: number;
  };
  thinking: {
    logical: number;
    emotional: number;
  };
}