// 人格维度中文名称
export const DIMENSION_NAMES = {
  motivation: '动机倾向',
  information: '信息处理',
  behavior: '行为表现',
  thinking: '思维模式'
}

// 特质中文名称
export const TRAIT_NAMES = {
  internal: '内驱',
  external: '外驱',
  intuitive: '直觉',
  sensing: '感知',
  proactive: '主动',
  adaptive: '适应',
  logical: '逻辑',
  emotional: '情感'
}

// 人格类型中文名称
export const PERSONALITY_TYPE_NAMES: Record<string, string> = {
  'INPL': '战略家',
  'INPF': '创新者',
  'INAL': '分析师',
  'INAF': '理想主义者',
  'ISPL': '执行者',
  'ISPF': '服务者',
  'ISAL': '观察者',
  'ISAF': '支持者',
  'ENPL': '领导者',
  'ENPF': '激励者',
  'ENAL': '协调者',
  'ENAF': '调节者',
  'ESPL': '推动者',
  'ESPF': '行动者',
  'ESAL': '协作者',
  'ESAF': '和谐者'
}

// 测试配置
export const TEST_CONFIG = {
  QUESTIONS_PER_PAGE: 1,
  AUTO_SAVE_INTERVAL: 30000, // 30秒自动保存
  RESULT_CACHE_DURATION: 7 * 24 * 60 * 60 * 1000, // 7天
  MAX_HISTORY_COUNT: 10
}

// 颜色主题
export const COLORS = {
  primary: '#667eea',
  secondary: '#764ba2',
  success: '#4caf50',
  warning: '#ff9800',
  error: '#f44336',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
}