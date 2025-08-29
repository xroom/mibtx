<template>
  <view class="result-container">
    <!-- 结果标题 -->
    <view class="result-header">
      <text class="congratulations">🎉 测试完成</text>
      <view class="personality-type">
        <text class="type-code">{{ result.personalityType || '--' }}</text>
        <text class="type-name">{{ personalityTypeName }}</text>
      </view>
    </view>

    <!-- 总体分析 -->
    <view class="analysis-card">
      <view class="card-title">
        <text class="icon">📊</text>
        <text class="title-text">性格概述</text>
      </view>
      <text class="summary-text">{{ result.analysis?.summary || '加载中...' }}</text>
    </view>

    <!-- 维度得分 -->
    <view class="dimensions-card">
      <view class="card-title">
        <text class="icon">🎯</text>
        <text class="title-text">维度分析</text>
      </view>
      
      <view class="dimension-item" v-for="(dimension, key) in dimensionsData" :key="key">
        <view class="dimension-header">
          <text class="dimension-name">{{ dimension.name }}</text>
          <text class="dominant-trait">{{ dimension.dominantTrait }}</text>
        </view>
        <view class="dimension-bar">
          <view class="bar-container">
            <view class="bar-fill left" :style="{ width: dimension.leftPercentage + '%' }"></view>
            <view class="bar-fill right" :style="{ width: dimension.rightPercentage + '%' }"></view>
          </view>
          <view class="bar-labels">
            <text class="label left">{{ dimension.leftLabel }}</text>
            <text class="label right">{{ dimension.rightLabel }}</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 优势特质 -->
    <view class="strengths-card">
      <view class="card-title">
        <text class="icon">💪</text>
        <text class="title-text">优势特质</text>
      </view>
      <view class="traits-list">
        <view class="trait-item" v-for="strength in (result.analysis?.strengths || [])" :key="strength">
          <text class="trait-text">{{ strength }}</text>
        </view>
      </view>
    </view>

    <!-- 发展建议 -->
    <view class="suggestions-card">
      <view class="card-title">
        <text class="icon">💡</text>
        <text class="title-text">发展建议</text>
      </view>
      <view class="suggestions-list">
        <view class="suggestion-item" v-for="suggestion in (result.analysis?.suggestions || [])" :key="suggestion">
          <text class="suggestion-text">• {{ suggestion }}</text>
        </view>
      </view>
    </view>

    <!-- 职业建议 -->
    <view class="career-card">
      <view class="card-title">
        <text class="icon">🎯</text>
        <text class="title-text">职业建议</text>
      </view>
      <view class="career-list">
        <view class="career-item" v-for="career in (result.analysis?.careerAdvice || [])" :key="career">
          <text class="career-text">{{ career }}</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="actions">
      <button class="share-btn" @click="shareResult">
        生成分享图片
      </button>
      <button class="restart-btn" @click="restartTest">
        重新测试
      </button>
    </view>

    <!-- 返回首页 -->
    <view class="back-home">
      <button class="home-btn" @click="goHome">
        返回首页
      </button>
    </view>
    
    <!-- 隐藏的 Canvas 用于生成图片 -->
    <canvas 
      v-if="!isH5"
      id="result-canvas"
      type="2d"
      class="hidden-canvas"
      :style="{ width: '750px', height: '1200px', position: 'fixed', left: '-9999px', top: '-9999px' }"
    ></canvas>
  </view>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import Taro from '@tarojs/taro'
import { DIMENSION_NAMES, TRAIT_NAMES, PERSONALITY_TYPE_NAMES } from '../../utils/constants'
import { saveTestResult } from '../../utils/storage'
import { shareImage } from '../../utils/imageGenerator'
import './index.scss'

export default {
  setup() {
    const result = ref({
      personalityType: '',
      analysis: {
        summary: '',
        strengths: [],
        suggestions: [],
        careerAdvice: []
      },
      scores: null
    })
    
    // 检测是否为 H5 环境
    const isH5 = computed(() => process.env.TARO_ENV === 'h5')
    
    onMounted(() => {
      loadResult()
    })

    // 加载结果数据
    const loadResult = () => {
      try {
        const router = Taro.getCurrentInstance().router
        const resultParam = router.params.result
        if (resultParam) {
          const parsedResult = JSON.parse(decodeURIComponent(resultParam))
          
          // 验证数据完整性
          if (parsedResult && parsedResult.analysis && parsedResult.personalityType && parsedResult.scores) {
            result.value = parsedResult
            // 保存结果到本地
            saveTestResult(result.value)
          } else {
            throw new Error('结果数据不完整')
          }
        } else {
          throw new Error('结果数据不存在')
        }
      } catch (error) {
        console.error('加载结果失败:', error)
        Taro.showToast({
          title: '加载结果失败',
          icon: 'none'
        })
        setTimeout(() => {
          Taro.navigateBack()
        }, 2000)
      }
    }

    // 人格类型名称
    const personalityTypeName = computed(() => {
      return PERSONALITY_TYPE_NAMES[result.value.personalityType] || '加载中...'
    })

    // 维度数据处理
    const dimensionsData = computed(() => {
      if (!result.value.scores) return {}
      
      const scores = result.value.scores
      // 安全检查所有必需属性
      if (!scores.motivation || !scores.information || !scores.behavior || !scores.thinking) {
        return {}
      }
      return {
        motivation: {
          name: DIMENSION_NAMES.motivation,
          leftLabel: TRAIT_NAMES.internal,
          rightLabel: TRAIT_NAMES.external,
          leftScore: scores.motivation.internal,
          rightScore: scores.motivation.external,
          leftPercentage: (scores.motivation.internal / (scores.motivation.internal + scores.motivation.external)) * 100,
          rightPercentage: (scores.motivation.external / (scores.motivation.internal + scores.motivation.external)) * 100,
          dominantTrait: scores.motivation.internal >= scores.motivation.external ? TRAIT_NAMES.internal : TRAIT_NAMES.external
        },
        information: {
          name: DIMENSION_NAMES.information,
          leftLabel: TRAIT_NAMES.intuitive,
          rightLabel: TRAIT_NAMES.sensing,
          leftScore: scores.information.intuitive,
          rightScore: scores.information.sensing,
          leftPercentage: (scores.information.intuitive / (scores.information.intuitive + scores.information.sensing)) * 100,
          rightPercentage: (scores.information.sensing / (scores.information.intuitive + scores.information.sensing)) * 100,
          dominantTrait: scores.information.intuitive >= scores.information.sensing ? TRAIT_NAMES.intuitive : TRAIT_NAMES.sensing
        },
        behavior: {
          name: DIMENSION_NAMES.behavior,
          leftLabel: TRAIT_NAMES.proactive,
          rightLabel: TRAIT_NAMES.adaptive,
          leftScore: scores.behavior.proactive,
          rightScore: scores.behavior.adaptive,
          leftPercentage: (scores.behavior.proactive / (scores.behavior.proactive + scores.behavior.adaptive)) * 100,
          rightPercentage: (scores.behavior.adaptive / (scores.behavior.proactive + scores.behavior.adaptive)) * 100,
          dominantTrait: scores.behavior.proactive >= scores.behavior.adaptive ? TRAIT_NAMES.proactive : TRAIT_NAMES.adaptive
        },
        thinking: {
          name: DIMENSION_NAMES.thinking,
          leftLabel: TRAIT_NAMES.logical,
          rightLabel: TRAIT_NAMES.emotional,
          leftScore: scores.thinking.logical,
          rightScore: scores.thinking.emotional,
          leftPercentage: (scores.thinking.logical / (scores.thinking.logical + scores.thinking.emotional)) * 100,
          rightPercentage: (scores.thinking.emotional / (scores.thinking.logical + scores.thinking.emotional)) * 100,
          dominantTrait: scores.thinking.logical >= scores.thinking.emotional ? TRAIT_NAMES.logical : TRAIT_NAMES.emotional
        }
      }
    })

    // 分享结果
    const shareResult = async () => {
      try {
        if (!result.value.personalityType) {
          Taro.showToast({
            title: '结果数据不完整',
            icon: 'none'
          })
          return
        }
        
        await shareImage(result.value)
      } catch (error) {
        console.error('分享失败:', error)
        Taro.showToast({
          title: '分享失败，请稍后重试',
          icon: 'none'
        })
      }
    }

    // 重新测试
    const restartTest = () => {
      Taro.showModal({
        title: '重新测试',
        content: '确定要重新开始测试吗？',
        success: (res) => {
          if (res.confirm) {
            Taro.redirectTo({
              url: '/pages/test-intro/index'
            })
          }
        }
      })
    }

    // 返回首页
    const goHome = () => {
      Taro.reLaunch({
        url: '/pages/index/index'
      })
    }

    return {
      result,
      personalityTypeName,
      dimensionsData,
      isH5,
      shareResult,
      restartTest,
      goHome
    }
  }
}
</script>