import Taro from '@tarojs/taro'
import { TestProgress } from '../types/result'
import { Answer } from '../types/question'

// 存储键名常量
const STORAGE_KEYS = {
  TEST_PROGRESS: 'mibt_test_progress',
  TEST_RESULTS: 'mibt_test_results',
  USER_INFO: 'mibt_user_info'
}

// 保存测试进度
export const saveTestProgress = (progress: TestProgress): void => {
  try {
    Taro.setStorageSync(STORAGE_KEYS.TEST_PROGRESS, progress)
  } catch (error) {
    console.error('保存测试进度失败:', error)
  }
}

// 获取测试进度
export const getTestProgress = (): TestProgress | null => {
  try {
    return Taro.getStorageSync(STORAGE_KEYS.TEST_PROGRESS)
  } catch (error) {
    console.error('获取测试进度失败:', error)
    return null
  }
}

// 清除测试进度
export const clearTestProgress = (): void => {
  try {
    Taro.removeStorageSync(STORAGE_KEYS.TEST_PROGRESS)
  } catch (error) {
    console.error('清除测试进度失败:', error)
  }
}

// 保存测试结果
export const saveTestResult = (result: any): void => {
  try {
    const existingResults = getTestResults()
    const updatedResults = [result, ...existingResults.slice(0, 9)] // 只保留最近10次结果
    Taro.setStorageSync(STORAGE_KEYS.TEST_RESULTS, updatedResults)
  } catch (error) {
    console.error('保存测试结果失败:', error)
  }
}

// 获取测试结果列表
export const getTestResults = (): any[] => {
  try {
    return Taro.getStorageSync(STORAGE_KEYS.TEST_RESULTS) || []
  } catch (error) {
    console.error('获取测试结果失败:', error)
    return []
  }
}

// 保存用户信息
export const saveUserInfo = (userInfo: any): void => {
  try {
    Taro.setStorageSync(STORAGE_KEYS.USER_INFO, userInfo)
  } catch (error) {
    console.error('保存用户信息失败:', error)
  }
}

// 获取用户信息
export const getUserInfo = (): any | null => {
  try {
    return Taro.getStorageSync(STORAGE_KEYS.USER_INFO)
  } catch (error) {
    console.error('获取用户信息失败:', error)
    return null
  }
}