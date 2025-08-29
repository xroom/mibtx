# MIBT 人格测试小程序

这是一个基于 Taro + Vue 3 开发的微信小程序，用于进行 MIBT 人格测试。

## 项目特点

- 🎯 **科学测评** - 基于心理学理论设计的专业测试题目
- 📊 **精准分析** - 多维度分析你的性格特质
- 💡 **深度洞察** - 提供个性化的成长建议
- 🎨 **精美界面** - 现代化的用户界面设计

## 技术栈

- **框架**: Taro 4.1.5
- **前端框架**: Vue 3
- **样式**: Sass
- **构建工具**: Vite
- **语言**: TypeScript

## 开发环境

- Node.js >= 20.9.0
- npm 或 yarn

## 快速开始

### 1. 安装依赖

```bash
npm install --legacy-peer-deps
```

### 2. 启动开发服务器

```bash
# 微信小程序
npm run dev:weapp

# H5
npm run dev:h5
```

### 3. 构建生产版本

```bash
# 微信小程序
npm run build:weapp

# H5
npm run build:h5
```

## 微信开发者工具使用

1. 打开微信开发者工具
2. 选择「导入项目」
3. 项目目录选择 `dist` 文件夹
4. AppID 可以使用测试 AppID 或留空
5. 点击「导入」即可预览小程序

## 项目结构

```
src/
├── types/                  # TypeScript 类型定义
│   ├── question.ts       # 题目相关类型
│   ├── result.ts         # 结果相关类型
│   └── user.ts           # 用户相关类型
├── utils/                # 工具函数
│   ├── questions.ts      # 题库管理
│   ├── calculator.ts     # 结果计算
│   ├── storage.ts        # 本地存储
│   └── constants.ts      # 常量定义
├── pages/                # 页面目录
│   ├── index/            # 首页
│   ├── test-intro/       # 测试说明页
│   ├── question/         # 答题页面
│   └── result/           # 结果页面
├── app.config.ts          # 全局配置
├── app.scss              # 全局样式
├── app.ts                # 入口文件
└── index.html            # H5 入口
```

## 当前状态

✅ 项目初始化完成
✅ 基础页面和样式创建
✅ 微信小程序构建成功
✅ 测试流程页面实现
✅ 题库系统完成
✅ 结果计算算法实现
✅ 结果展示页面完成
✅ 本地存储功能
✅ 测试进度保存
🚧 分享功能开发中
🚧 历史记录功能开发中

## 下一步开发计划

1. 添加历史记录页面
2. 实现分享功能
3. 添加更多题目到题库
4. 优化结果分析算法
5. 添加数据可视化图表
6. 实现用户系统
7. 增加日夜间主题切换
8. 添加声音反馈和动画效果

## 许可证

MIT License