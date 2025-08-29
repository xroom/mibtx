<template>
  <view class="intro-container">
    <view class="header">
      <text class="title">MIBT 人格测试说明</text>
      <text class="subtitle">了解测试规则，获得更准确的结果</text>
    </view>

    <view class="content">
      <!-- 测试介绍 -->
      <view class="section">
        <view class="section-title">
          <text class="icon">📋</text>
          <text class="title-text">测试介绍</text>
        </view>
        <view class="section-content">
          <text class="desc">
            MIBT (Motivation-Information-Behavior-Thinking) 人格测试是基于现代心理学理论开发的人格评估工具。
            通过分析你在四个核心维度上的表现，帮助你深入了解自己的性格特质和行为模式。
          </text>
        </view>
      </view>

      <!-- 四个维度 -->
      <view class="section">
        <view class="section-title">
          <text class="icon">🎯</text>
          <text class="title-text">测试维度</text>
        </view>
        <view class="section-content">
          <view class="dimension-item">
            <view class="dimension-header">
              <text class="dimension-name">M - 动机倾向</text>
              <text class="dimension-desc">内驱 vs 外驱</text>
            </view>
            <text class="dimension-detail">评估你的动力来源：是来自内在的成就感还是外部的认可</text>
          </view>
          
          <view class="dimension-item">
            <view class="dimension-header">
              <text class="dimension-name">I - 信息处理</text>
              <text class="dimension-desc">直觉 vs 感知</text>
            </view>
            <text class="dimension-detail">了解你处理信息的方式：偏好直觉洞察还是具体感知</text>
          </view>
          
          <view class="dimension-item">
            <view class="dimension-header">
              <text class="dimension-name">B - 行为表现</text>
              <text class="dimension-desc">主动 vs 适应</text>
            </view>
            <text class="dimension-detail">分析你的行为风格：主动推进还是灵活适应</text>
          </view>
          
          <view class="dimension-item">
            <view class="dimension-header">
              <text class="dimension-name">T - 思维模式</text>
              <text class="dimension-desc">逻辑 vs 情感</text>
            </view>
            <text class="dimension-detail">探索你的决策依据：理性分析还是情感考量</text>
          </view>
        </view>
      </view>

      <!-- 答题指南 -->
      <view class="section">
        <view class="section-title">
          <text class="icon">💡</text>
          <text class="title-text">答题指南</text>
        </view>
        <view class="section-content">
          <view class="guide-item">
            <text class="guide-number">1</text>
            <text class="guide-text">请根据你的真实想法和日常行为习惯来回答</text>
          </view>
          <view class="guide-item">
            <text class="guide-number">2</text>
            <text class="guide-text">选择最符合你直觉反应的选项，不要过度思考</text>
          </view>
          <view class="guide-item">
            <text class="guide-number">3</text>
            <text class="guide-text">没有对错之分，每个选项都代表不同的人格特质</text>
          </view>
          <view class="guide-item">
            <text class="guide-number">4</text>
            <text class="guide-text">测试过程中可以暂停，你的进度会自动保存</text>
          </view>
        </view>
      </view>

      <!-- 注意事项 -->
      <view class="section">
        <view class="section-title">
          <text class="icon">⚠️</text>
          <text class="title-text">注意事项</text>
        </view>
        <view class="section-content">
          <view class="notice-item">
            <text class="notice-text">• 请在相对安静的环境中完成测试</text>
          </view>
          <view class="notice-item">
            <text class="notice-text">• 建议一次性完成，预计用时 8-12 分钟</text>
          </view>
          <view class="notice-item">
            <text class="notice-text">• 请诚实作答，这样结果才更准确</text>
          </view>
          <view class="notice-item">
            <text class="notice-text">• 测试结果仅供参考，不能替代专业评估</text>
          </view>
        </view>
      </view>
    </view>

    <view class="actions">
      <button class="back-btn" @click="goBack">
        返回首页
      </button>
      <button class="start-btn" @click="startTest">
        开始测试
      </button>
    </view>
  </view>
</template>

<script>
import Taro from '@tarojs/taro'
import './index.scss'

export default {
  setup() {
    const goBack = () => {
      Taro.navigateBack()
    }

    const startTest = () => {
      Taro.navigateTo({
        url: '/pages/question/index'
      })
    }

    return {
      goBack,
      startTest
    }
  }
}
</script>