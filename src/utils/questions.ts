import { Question, PersonalityDimension } from '../types/question'

// MIBT 人格测试题库
export const questionBank: Question[] = [
  // 动机倾向 (Motivation) 题目
  {
    id: 1,
    text: "在团队项目中，你更倾向于：",
    dimension: PersonalityDimension.MOTIVATION,
    trait: "motivation",
    weight: 1,
    options: [
      { id: "1a", text: "主动承担核心任务，推动项目进展", score: 5, trait: "internal" },
      { id: "1b", text: "配合他人安排，完成分配的工作", score: 3, trait: "external" },
      { id: "1c", text: "等待明确指示后再行动", score: 1, trait: "external" },
      { id: "1d", text: "根据自己的想法独立完成部分", score: 4, trait: "internal" }
    ]
  },
  {
    id: 2,
    text: "当面临困难挑战时，你通常：",
    dimension: PersonalityDimension.MOTIVATION,
    trait: "motivation",
    weight: 1,
    options: [
      { id: "2a", text: "内心充满斗志，主动寻找解决方案", score: 5, trait: "internal" },
      { id: "2b", text: "希望得到他人的鼓励和支持", score: 2, trait: "external" },
      { id: "2c", text: "需要外部压力才能全力以赴", score: 1, trait: "external" },
      { id: "2d", text: "凭借内在动力坚持到底", score: 4, trait: "internal" }
    ]
  },
  {
    id: 3,
    text: "你的工作动力主要来源于：",
    dimension: PersonalityDimension.MOTIVATION,
    trait: "motivation",
    weight: 1,
    options: [
      { id: "3a", text: "个人成就感和自我实现", score: 5, trait: "internal" },
      { id: "3b", text: "他人的认可和赞赏", score: 2, trait: "external" },
      { id: "3c", text: "外部奖励和激励制度", score: 1, trait: "external" },
      { id: "3d", text: "内在的使命感和价值观", score: 4, trait: "internal" }
    ]
  },

  // 信息处理 (Information) 题目
  {
    id: 4,
    text: "在学习新知识时，你更喜欢：",
    dimension: PersonalityDimension.INFORMATION,
    trait: "information",
    weight: 1,
    options: [
      { id: "4a", text: "通过直觉快速把握整体概念", score: 5, trait: "intuitive" },
      { id: "4b", text: "逐步学习具体的细节和事实", score: 2, trait: "sensing" },
      { id: "4c", text: "通过实际操作来理解", score: 1, trait: "sensing" },
      { id: "4d", text: "联想相关经验形成理解", score: 4, trait: "intuitive" }
    ]
  },
  {
    id: 5,
    text: "面对复杂问题时，你倾向于：",
    dimension: PersonalityDimension.INFORMATION,
    trait: "information",
    weight: 1,
    options: [
      { id: "5a", text: "凭直觉寻找潜在的模式和联系", score: 5, trait: "intuitive" },
      { id: "5b", text: "收集详细数据逐一分析", score: 2, trait: "sensing" },
      { id: "5c", text: "依靠已有经验和事实", score: 1, trait: "sensing" },
      { id: "5d", text: "从多个角度思考可能性", score: 4, trait: "intuitive" }
    ]
  },
  {
    id: 6,
    text: "在做决策时，你更重视：",
    dimension: PersonalityDimension.INFORMATION,
    trait: "information",
    weight: 1,
    options: [
      { id: "6a", text: "未来的潜在可能性", score: 5, trait: "intuitive" },
      { id: "6b", text: "当前的具体事实", score: 2, trait: "sensing" },
      { id: "6c", text: "可观察到的实际结果", score: 1, trait: "sensing" },
      { id: "6d", text: "创新的解决思路", score: 4, trait: "intuitive" }
    ]
  },

  // 行为表现 (Behavior) 题目
  {
    id: 7,
    text: "在工作环境中，你更倾向于：",
    dimension: PersonalityDimension.BEHAVIOR,
    trait: "behavior",
    weight: 1,
    options: [
      { id: "7a", text: "主动发起新项目和倡议", score: 5, trait: "proactive" },
      { id: "7b", text: "根据情况灵活调整策略", score: 2, trait: "adaptive" },
      { id: "7c", text: "等待形势明朗再行动", score: 1, trait: "adaptive" },
      { id: "7d", text: "设定目标并积极推进", score: 4, trait: "proactive" }
    ]
  },
  {
    id: 8,
    text: "当计划发生变化时，你通常：",
    dimension: PersonalityDimension.BEHAVIOR,
    trait: "behavior",
    weight: 1,
    options: [
      { id: "8a", text: "坚持原计划，努力克服障碍", score: 4, trait: "proactive" },
      { id: "8b", text: "快速适应新情况", score: 5, trait: "adaptive" },
      { id: "8c", text: "等待他人指导如何应对", score: 1, trait: "adaptive" },
      { id: "8d", text: "主动修改计划以应对变化", score: 3, trait: "proactive" }
    ]
  },
  {
    id: 9,
    text: "在团队合作中，你的角色通常是：",
    dimension: PersonalityDimension.BEHAVIOR,
    trait: "behavior",
    weight: 1,
    options: [
      { id: "9a", text: "领导者，推动团队前进", score: 5, trait: "proactive" },
      { id: "9b", text: "协调者，平衡各方需求", score: 3, trait: "adaptive" },
      { id: "9c", text: "支持者，配合团队需要", score: 2, trait: "adaptive" },
      { id: "9d", text: "创新者，提出新想法", score: 4, trait: "proactive" }
    ]
  },

  // 思维模式 (Thinking) 题目
  {
    id: 10,
    text: "在做重要决定时，你主要依据：",
    dimension: PersonalityDimension.THINKING,
    trait: "thinking",
    weight: 1,
    options: [
      { id: "10a", text: "逻辑分析和客观事实", score: 5, trait: "logical" },
      { id: "10b", text: "内心感受和价值观", score: 2, trait: "emotional" },
      { id: "10c", text: "对他人情感的考虑", score: 1, trait: "emotional" },
      { id: "10d", text: "理性思考和数据支撑", score: 4, trait: "logical" }
    ]
  },
  {
    id: 11,
    text: "处理冲突时，你更注重：",
    dimension: PersonalityDimension.THINKING,
    trait: "thinking",
    weight: 1,
    options: [
      { id: "11a", text: "找出问题的根本原因", score: 5, trait: "logical" },
      { id: "11b", text: "维护关系的和谐", score: 2, trait: "emotional" },
      { id: "11c", text: "照顾各方的感受", score: 1, trait: "emotional" },
      { id: "11d", text: "寻找最优解决方案", score: 4, trait: "logical" }
    ]
  },
  {
    id: 12,
    text: "评价一个方案时，你首先考虑：",
    dimension: PersonalityDimension.THINKING,
    trait: "thinking",
    weight: 1,
    options: [
      { id: "12a", text: "效率和效果", score: 5, trait: "logical" },
      { id: "12b", text: "对人的影响", score: 2, trait: "emotional" },
      { id: "12c", text: "是否符合价值观", score: 1, trait: "emotional" },
      { id: "12d", text: "可行性和合理性", score: 4, trait: "logical" }
    ]
  }
]

// 获取所有题目
export const getAllQuestions = (): Question[] => {
  return [...questionBank]
}

// 根据维度获取题目
export const getQuestionsByDimension = (dimension: PersonalityDimension): Question[] => {
  return questionBank.filter(q => q.dimension === dimension)
}

// 获取题目总数
export const getTotalQuestions = (): number => {
  return questionBank.length
}