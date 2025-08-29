import { Answer, DimensionScores, DimensionTraits, PersonalityDimension } from '../types/question'
import { PersonalityType, PersonalityAnalysis, TestResult } from '../types/result'

// 计算各维度得分
export const calculateDimensionScores = (answers: Answer[]): DimensionScores => {
  const scores: DimensionScores = {
    motivation: { internal: 0, external: 0 },
    information: { intuitive: 0, sensing: 0 },
    behavior: { proactive: 0, adaptive: 0 },
    thinking: { logical: 0, emotional: 0 }
  }

  answers.forEach(answer => {
    switch (answer.dimension) {
      case PersonalityDimension.MOTIVATION:
        if (answer.trait === 'internal') {
          scores.motivation.internal += answer.score
        } else {
          scores.motivation.external += answer.score
        }
        break
      case PersonalityDimension.INFORMATION:
        if (answer.trait === 'intuitive') {
          scores.information.intuitive += answer.score
        } else {
          scores.information.sensing += answer.score
        }
        break
      case PersonalityDimension.BEHAVIOR:
        if (answer.trait === 'proactive') {
          scores.behavior.proactive += answer.score
        } else {
          scores.behavior.adaptive += answer.score
        }
        break
      case PersonalityDimension.THINKING:
        if (answer.trait === 'logical') {
          scores.thinking.logical += answer.score
        } else {
          scores.thinking.emotional += answer.score
        }
        break
    }
  })

  return scores
}

// 确定人格特质
export const determineDimensionTraits = (scores: DimensionScores): DimensionTraits => {
  return {
    motivation: scores.motivation.internal >= scores.motivation.external ? 'internal' : 'external',
    information: scores.information.intuitive >= scores.information.sensing ? 'intuitive' : 'sensing',
    behavior: scores.behavior.proactive >= scores.behavior.adaptive ? 'proactive' : 'adaptive',
    thinking: scores.thinking.logical >= scores.thinking.emotional ? 'logical' : 'emotional'
  }
}

// 生成人格类型代码
export const generatePersonalityType = (traits: DimensionTraits): PersonalityType => {
  const m = traits.motivation === 'internal' ? 'I' : 'E'
  const i = traits.information === 'intuitive' ? 'N' : 'S'
  const b = traits.behavior === 'proactive' ? 'P' : 'A'
  const t = traits.thinking === 'logical' ? 'L' : 'F'
  
  return `${m}${i}${b}${t}`
}

// 人格类型分析数据库
const personalityAnalysisDB: Record<string, PersonalityAnalysis> = {
  'INPL': {
    summary: '内驱直觉主动逻辑型 - 你是一个充满创新精神的战略家，善于独立思考并主动推动变革。',
    strengths: ['独立思考能力强', '创新意识突出', '逻辑分析清晰', '主动解决问题'],
    weaknesses: ['可能过于理想化', '有时忽视他人感受', '对细节关注不够'],
    suggestions: ['多与他人沟通交流', '关注实施细节', '考虑决策的人情因素'],
    careerAdvice: ['战略规划师', '产品经理', '创业者', '研发工程师'],
    relationshipAdvice: ['学会倾听他人意见', '表达时考虑对方感受', '建立良好的团队协作关系']
  },
  'INPF': {
    summary: '内驱直觉主动情感型 - 你是一个富有激情的创新者，能够平衡理性思考与情感关怀。',
    strengths: ['创新思维活跃', '情感丰富敏感', '主动关心他人', '适应能力强'],
    weaknesses: ['可能过于感性', '决策时容易犹豫', '对批评较为敏感'],
    suggestions: ['加强逻辑思维训练', '建立客观评价标准', '提高抗压能力'],
    careerAdvice: ['创意设计师', '心理咨询师', '教育工作者', '市场营销'],
    relationshipAdvice: ['保持理性思考', '学会处理冲突', '建立健康界限']
  },
  'INAL': {
    summary: '内驱直觉适应逻辑型 - 你是一个灵活的分析师，能够在变化中保持清晰的思路。',
    strengths: ['分析能力强', '适应性好', '思维敏捷', '学习能力强'],
    weaknesses: ['可能缺乏持续性', '对常规工作兴趣不高', '有时过于理性'],
    suggestions: ['培养执行力', '关注情感需求', '建立稳定的工作习惯'],
    careerAdvice: ['数据分析师', '顾问', '研究员', '技术专家'],
    relationshipAdvice: ['增加情感表达', '主动关心他人', '培养耐心']
  },
  'INAF': {
    summary: '内驱直觉适应情感型 - 你是一个温和的理想主义者，善于在变化中寻找平衡。',
    strengths: ['理解力强', '包容性好', '创意思维', '情感智慧高'],
    weaknesses: ['可能缺乏果断性', '避免冲突', '对自己要求过高'],
    suggestions: ['提高决策效率', '学会坚持立场', '接受不完美'],
    careerAdvice: ['人力资源', '咨询师', '艺术创作', '社会工作'],
    relationshipAdvice: ['表达真实想法', '建立清晰边界', '增强自信心']
  },
  'ISPL': {
    summary: '内驱感知主动逻辑型 - 你是一个务实的执行者，善于将想法转化为实际行动。',
    strengths: ['执行力强', '注重细节', '逻辑清晰', '责任心强'],
    weaknesses: ['可能过于刚性', '对变化适应较慢', '创新意识不强'],
    suggestions: ['增加灵活性', '培养创新思维', '关注他人感受'],
    careerAdvice: ['项目经理', '工程师', '财务管理', '运营管理'],
    relationshipAdvice: ['增加情感互动', '学会变通', '倾听他人意见']
  },
  'ISPF': {
    summary: '内驱感知主动情感型 - 你是一个贴心的行动派，能够将关怀转化为具体行动。',
    strengths: ['执行力强', '关心他人', '注重实际', '责任感强'],
    weaknesses: ['可能过于关注他人', '忽视自己需求', '对变化抵触'],
    suggestions: ['关注自我需求', '增加灵活性', '培养创新思维'],
    careerAdvice: ['客户服务', '医护工作', '教育培训', '社区服务'],
    relationshipAdvice: ['平衡给予与接受', '表达个人需求', '保持独立性']
  },
  'ISAL': {
    summary: '内驱感知适应逻辑型 - 你是一个稳重的观察者，善于在稳定中寻求优化。',
    strengths: ['观察力敏锐', '分析准确', '稳定可靠', '学习能力强'],
    weaknesses: ['可能过于保守', '主动性不足', '对情感关注不够'],
    suggestions: ['增加主动性', '关注情感需求', '尝试新方法'],
    careerAdvice: ['质量管理', '技术支持', '研究分析', '风险控制'],
    relationshipAdvice: ['主动表达关心', '增加社交活动', '培养领导力']
  },
  'ISAF': {
    summary: '内驱感知适应情感型 - 你是一个温和的支持者，善于在稳定中提供关怀。',
    strengths: ['同理心强', '稳定可靠', '善于倾听', '团队协作好'],
    weaknesses: ['可能缺乏主动性', '避免冲突', '自我表达不足'],
    suggestions: ['增强自信心', '主动表达意见', '培养领导能力'],
    careerAdvice: ['人事管理', '客户关系', '心理咨询', '团队协调'],
    relationshipAdvice: ['增强自信表达', '学会说不', '主动争取机会']
  },
  'ENPL': {
    summary: '外驱直觉主动逻辑型 - 你是一个充满活力的领导者，善于激励他人实现目标。',
    strengths: ['领导力强', '影响力大', '创新思维', '目标导向'],
    weaknesses: ['可能过于强势', '忽视细节', '对他人耐心不足'],
    suggestions: ['培养耐心', '关注细节', '倾听他人意见'],
    careerAdvice: ['高级管理', '销售总监', '创业领导', '战略顾问'],
    relationshipAdvice: ['学会授权', '增加同理心', '控制情绪']
  },
  'ENPF': {
    summary: '外驱直觉主动情感型 - 你是一个魅力四射的激励者，能够感染和影响他人。',
    strengths: ['沟通能力强', '感染力强', '创意丰富', '团队建设好'],
    weaknesses: ['可能过于乐观', '注意力分散', '对批评敏感'],
    suggestions: ['保持现实感', '专注重点', '接受建设性批评'],
    careerAdvice: ['公关经理', '培训师', '市场营销', '团队领导'],
    relationshipAdvice: ['深化关系质量', '保持真实性', '管理期望']
  },
  'ENAL': {
    summary: '外驱直觉适应逻辑型 - 你是一个灵活的协调者，善于在复杂环境中找到平衡。',
    strengths: ['适应性强', '协调能力好', '思维敏捷', '学习快速'],
    weaknesses: ['可能缺乏持续性', '决策时犹豫', '对常规工作兴趣不高'],
    suggestions: ['提高执行力', '培养专注力', '建立稳定习惯'],
    careerAdvice: ['商务拓展', '项目协调', '咨询顾问', '关系管理'],
    relationshipAdvice: ['深化承诺', '保持一致性', '主动承担责任']
  },
  'ENAF': {
    summary: '外驱直觉适应情感型 - 你是一个和谐的调节者，善于营造积极的团队氛围。',
    strengths: ['人际关系好', '团队和谐', '创意思维', '同理心强'],
    weaknesses: ['可能避免冲突', '决策犹豫', '过度关注他人'],
    suggestions: ['增强决断力', '学会处理冲突', '关注自我需求'],
    careerAdvice: ['人力资源', '团队管理', '公共关系', '培训发展'],
    relationshipAdvice: ['坚持原则', '表达真实想法', '建立界限']
  },
  'ESPL': {
    summary: '外驱感知主动逻辑型 - 你是一个高效的执行者，善于在团队中推动结果达成。',
    strengths: ['执行力强', '结果导向', '团队合作', '组织能力强'],
    weaknesses: ['可能过于急躁', '对变化适应慢', '忽视创新'],
    suggestions: ['培养耐心', '增加灵活性', '鼓励创新思维'],
    careerAdvice: ['运营管理', '销售管理', '生产管理', '项目执行'],
    relationshipAdvice: ['增加情感关怀', '学会变通', '培养创意']
  },
  'ESPF': {
    summary: '外驱感知主动情感型 - 你是一个热情的服务者，善于通过行动关怀他人。',
    strengths: ['服务意识强', '执行力好', '关心他人', '团队协作'],
    weaknesses: ['可能过度付出', '忽视自我', '对变化抵触'],
    suggestions: ['关注自我需求', '学会说不', '增加灵活性'],
    careerAdvice: ['客户服务', '销售代表', '培训师', '团队协调'],
    relationshipAdvice: ['平衡付出', '表达需求', '保持独立']
  },
  'ESAL': {
    summary: '外驱感知适应逻辑型 - 你是一个可靠的协作者，善于在团队中提供稳定支持。',
    strengths: ['团队合作好', '稳定可靠', '分析能力', '适应性强'],
    weaknesses: ['可能缺乏主动性', '避免风险', '创新不足'],
    suggestions: ['增加主动性', '尝试创新', '承担更多责任'],
    careerAdvice: ['行政管理', '客户支持', '质量保证', '团队支持'],
    relationshipAdvice: ['主动表达', '增强自信', '承担领导角色']
  },
  'ESAF': {
    summary: '外驱感知适应情感型 - 你是一个温暖的协调者，善于营造和谐的合作环境。',
    strengths: ['人际和谐', '团队精神', '服务意识', '同理心强'],
    weaknesses: ['可能过于迎合', '缺乏主见', '避免冲突'],
    suggestions: ['增强自信', '坚持立场', '学会处理冲突'],
    careerAdvice: ['人事协调', '客户关系', '社会服务', '团队建设'],
    relationshipAdvice: ['表达真实想法', '建立界限', '增强独立性']
  }
}

// 生成人格分析
export const generatePersonalityAnalysis = (personalityType: PersonalityType): PersonalityAnalysis => {
  return personalityAnalysisDB[personalityType] || {
    summary: '这是一个独特的人格类型，具有多元化的特质组合。',
    strengths: ['思维独特', '适应能力强', '学习能力好'],
    weaknesses: ['可能需要更多自我了解', '发展平衡的人格特质'],
    suggestions: ['继续自我探索', '发展个人优势', '改善薄弱环节'],
    careerAdvice: ['选择符合个人特质的职业', '发挥个人优势'],
    relationshipAdvice: ['增强自我认知', '改善人际关系']
  }
}

// 计算完整测试结果
export const calculateTestResult = (answers: Answer[], userId: string): TestResult => {
  const scores = calculateDimensionScores(answers)
  const traits = determineDimensionTraits(scores)
  const personalityType = generatePersonalityType(traits)
  const analysis = generatePersonalityAnalysis(personalityType)

  return {
    id: Date.now().toString(),
    userId,
    timestamp: Date.now(),
    scores,
    traits,
    personalityType,
    analysis
  }
}