<template>
  <view class="question-container">
    <!-- 进度条 -->
    <view class="progress-section">
      <view class="progress-bar">
        <view 
          class="progress-fill" 
          :style="{ width: progressPercentage + '%' }"
        ></view>
      </view>
      <text class="progress-text">
        {{ currentIndex + 1 }} / {{ totalQuestions }}
      </text>
    </view>

    <!-- 题目卡片 -->
    <view class="question-card">
      <view class="question-header">
        <text class="question-number">第 {{ currentIndex + 1 }} 题</text>
        <text class="dimension-tag">{{ currentDimensionName }}</text>
      </view>
      
      <view class="question-content">
        <text class="question-text">{{ currentQuestion.text }}</text>
      </view>
      
      <view class="options-list">
        <view 
          v-for="option in currentQuestion.options" 
          :key="option.id"
          class="option-item"
          :class="{ 'selected': selectedOption === option.id }"
          @click="selectOption(option)"
        >
          <view class="option-radio">
            <view v-if="selectedOption === option.id" class="option-dot"></view>
          </view>
          <text class="option-text">{{ option.text }}</text>
        </view>
      </view>
    </view>

    <!-- 操作按钮 -->
    <view class="actions">
      <button 
        class="prev-btn" 
        :class="{ 'disabled': currentIndex === 0 }"
        @click="prevQuestion"
        :disabled="currentIndex === 0"
      >
        上一题
      </button>
      
      <button 
        class="next-btn" 
        :class="{ 'disabled': !selectedOption }"
        @click="nextQuestion"
        :disabled="!selectedOption"
      >
        {{ isLastQuestion ? '完成测试' : '下一题' }}
      </button>
    </view>

    <!-- 保存提示 -->
    <view v-if="showSaveHint" class="save-hint">
      <text class="hint-text">✓ 进度已自动保存</text>
    </view>
  </view>
</template>

<script>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import Taro from '@tarojs/taro'
import { getAllQuestions } from '../../utils/questions'
import { DIMENSION_NAMES } from '../../utils/constants'
import { saveTestProgress, getTestProgress, clearTestProgress } from '../../utils/storage'
import { calculateTestResult } from '../../utils/calculator'
import './index.scss'

export default {
  setup() {
    const questions = ref([])
    const currentIndex = ref(0)
    const answers = ref([])
    const selectedOption = ref('')
    const showSaveHint = ref(false)
    let autoSaveTimer = null

    // 计算属性
    const currentQuestion = computed(() => {
      return questions.value[currentIndex.value] || {}
    })

    const totalQuestions = computed(() => {
      return questions.value.length
    })

    const progressPercentage = computed(() => {
      return totalQuestions.value > 0 ? ((currentIndex.value + 1) / totalQuestions.value) * 100 : 0
    })

    const currentDimensionName = computed(() => {
      return DIMENSION_NAMES[currentQuestion.value.dimension] || ''
    })

    const isLastQuestion = computed(() => {
      return currentIndex.value === totalQuestions.value - 1
    })

    // 初始化
    onMounted(() => {
      loadQuestions()
      loadProgress()
      startAutoSave()
    })

    onBeforeUnmount(() => {
      if (autoSaveTimer) {
        clearInterval(autoSaveTimer)
      }
    })

    // 加载题目
    const loadQuestions = () => {
      questions.value = getAllQuestions()
    }

    // 加载进度
    const loadProgress = () => {
      const progress = getTestProgress()
      if (progress && progress.answers.length > 0) {
        Taro.showModal({
          title: '发现未完成的测试',
          content: '是否继续之前的测试进度？',
          success: (res) => {
            if (res.confirm) {
              currentIndex.value = progress.currentQuestionIndex
              answers.value = progress.answers
              // 恢复当前题目的选项
              const currentAnswer = answers.value[currentIndex.value]
              if (currentAnswer) {
                selectedOption.value = currentAnswer.optionId
              }
            } else {
              clearTestProgress()
            }
          }
        })
      }
    }

    // 选择选项
    const selectOption = (option) => {
      selectedOption.value = option.id
      
      // 保存答案
      const answer = {
        questionId: currentQuestion.value.id,
        optionId: option.id,
        score: option.score,
        trait: option.trait,
        dimension: currentQuestion.value.dimension
      }
      
      // 更新答案数组
      answers.value[currentIndex.value] = answer
    }

    // 上一题
    const prevQuestion = () => {
      if (currentIndex.value > 0) {
        currentIndex.value--
        // 恢复选项
        const prevAnswer = answers.value[currentIndex.value]
        selectedOption.value = prevAnswer ? prevAnswer.optionId : ''
        saveProgress()
      }
    }

    // 下一题或完成测试
    const nextQuestion = () => {
      if (!selectedOption.value) return
      
      if (isLastQuestion.value) {
        completeTest()
      } else {
        currentIndex.value++
        selectedOption.value = ''
        // 如果下一题已有答案，恢复选项
        const nextAnswer = answers.value[currentIndex.value]
        if (nextAnswer) {
          selectedOption.value = nextAnswer.optionId
        }
        saveProgress()
      }
    }

    // 完成测试
    const completeTest = () => {
      try {
        // 计算结果
        const result = calculateTestResult(answers.value, 'user_' + Date.now())
        
        // 清除进度
        clearTestProgress()
        
        // 跳转到结果页面
        Taro.navigateTo({
          url: `/pages/result/index?result=${encodeURIComponent(JSON.stringify(result))}`
        })
      } catch (error) {
        console.error('计算结果失败:', error)
        Taro.showToast({
          title: '计算结果失败',
          icon: 'none'
        })
      }
    }

    // 保存进度
    const saveProgress = () => {
      const progress = {
        currentQuestionIndex: currentIndex.value,
        totalQuestions: totalQuestions.value,
        answers: answers.value,
        startTime: Date.now(),
        isCompleted: false
      }
      
      saveTestProgress(progress)
      showSaveHint.value = true
      setTimeout(() => {
        showSaveHint.value = false
      }, 2000)
    }

    // 自动保存
    const startAutoSave = () => {
      autoSaveTimer = setInterval(() => {
        if (answers.value.length > 0) {
          saveProgress()
        }
      }, 30000) // 30秒自动保存
    }

    return {
      currentQuestion,
      currentIndex,
      totalQuestions,
      progressPercentage,
      currentDimensionName,
      isLastQuestion,
      selectedOption,
      showSaveHint,
      selectOption,
      prevQuestion,
      nextQuestion
    }
  }
}
</script>