<template>
  <view class="container">
    <view class="header">
      <text class="title">MIBT 人格测试</text>
      <text class="subtitle">探索你的性格特质</text>
    </view>
    
    <view class="content">
      <view class="welcome">
        <text class="welcome-text">欢迎来到 MIBT 人格测试！</text>
        <text class="description">
          这是一个基于科学理论的人格测试工具，通过一系列精心设计的问题，
          帮助你深入了解自己的性格特质、行为倾向和思维模式。
        </text>
      </view>
      
      <view class="features">
        <view class="feature-item">
          <text class="feature-title">📊 科学测评</text>
          <text class="feature-desc">基于心理学理论设计的专业测试题目</text>
        </view>
        <view class="feature-item">
          <text class="feature-title">🎯 精准分析</text>
          <text class="feature-desc">多维度分析你的性格特质</text>
        </view>
        <view class="feature-item">
          <text class="feature-title">💡 深度洞察</text>
          <text class="feature-desc">提供个性化的成长建议</text>
        </view>
      </view>
      
      <view class="actions">
        <button class="start-btn" @click="startTest">
          开始测试
        </button>
        <button class="demo-btn" @click="viewDemo">
          查看示例
        </button>
      </view>
    </view>
    
    <view class="footer">
      <text class="footer-text">让我们一起探索内心的世界 ✨</text>
    </view>
  </view>
</template>

<script>
import { ref } from 'vue'
import Taro from '@tarojs/taro'
import './index.scss'

export default {
  setup () {
    const startTest = () => {
      console.log('开始测试按钮被点击')
      try {
        Taro.navigateTo({
          url: '/pages/test-intro/index'
        }).then(() => {
          console.log('跳转成功')
        }).catch((error) => {
          console.error('跳转失败:', error)
          Taro.showToast({
            title: '页面跳转失败',
            icon: 'none'
          })
        })
      } catch (error) {
        console.error('navigateTo error:', error)
        // fallback: 直接跳转
        window.location.href = '#/pages/test-intro/index'
      }
    }
    
    const viewDemo = () => {
      Taro.showToast({
        title: '示例功能开发中...',
        icon: 'none',
        duration: 2000
      })
    }
    
    return {
      startTest,
      viewDemo
    }
  }
}
</script>
