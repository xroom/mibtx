import Taro from '@tarojs/taro'
import { TestResult } from '../types/result'
import { DIMENSION_NAMES, TRAIT_NAMES, PERSONALITY_TYPE_NAMES } from './constants'

// 通用的绘制函数
const drawResultImage = async (ctx: any, result: TestResult, width: number, height: number) => {
  // 设置背景渐变
  const gradient = ctx.createLinearGradient(0, 0, 0, height)
  gradient.addColorStop(0, '#667eea')
  gradient.addColorStop(1, '#764ba2')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)
  
  // 绘制标题
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 48px Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('MIBT 人格测试结果', width / 2, 80)
  
  // 绘制人格类型
  const personalityTypeName = PERSONALITY_TYPE_NAMES[result.personalityType] || '未知类型'
  ctx.font = 'bold 72px Arial, sans-serif'
  ctx.fillText(result.personalityType, width / 2, 180)
  ctx.font = '36px Arial, sans-serif'
  ctx.fillText(personalityTypeName, width / 2, 230)
  
  // 绘制白色背景卡片
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)'
  ctx.fillRect(40, 280, width - 80, 800)
  
  // 绘制概述
  ctx.fillStyle = '#333333'
  ctx.font = 'bold 32px Arial, sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText('性格概述', 80, 340)
  
  // 处理文本换行
  ctx.font = '24px Arial, sans-serif'
  const summary = result.analysis.summary
  const maxWidth = width - 160
  const lineHeight = 36
  let currentY = 380
  
  // 简单的文本换行
  const words = summary.split('')
  let currentLine = ''
  const lines: string[] = []
  
  for (let i = 0; i < words.length; i++) {
    const testLine = currentLine + words[i]
    const metrics = ctx.measureText(testLine)
    if (metrics.width > maxWidth && currentLine !== '') {
      lines.push(currentLine)
      currentLine = words[i]
    } else {
      currentLine = testLine
    }
  }
  lines.push(currentLine)
  
  lines.slice(0, 4).forEach((line: string, index: number) => {
    ctx.fillText(line, 80, currentY + index * lineHeight)
  })
  
  currentY += Math.min(lines.length, 4) * lineHeight + 40
  
  // 绘制维度分析
  ctx.font = 'bold 32px Arial, sans-serif'
  ctx.fillText('维度分析', 80, currentY)
  currentY += 50
  
  // 绘制各维度
  const dimensions = [
    { key: 'motivation', name: DIMENSION_NAMES.motivation },
    { key: 'information', name: DIMENSION_NAMES.information },
    { key: 'behavior', name: DIMENSION_NAMES.behavior },
    { key: 'thinking', name: DIMENSION_NAMES.thinking }
  ]
  
  dimensions.forEach((dim, index) => {
    const scores = result.scores[dim.key as keyof typeof result.scores]
    const traits = Object.keys(scores) as [string, string]
    const leftTrait = traits[0]
    const rightTrait = traits[1]
    const leftScore = scores[leftTrait as keyof typeof scores] as number
    const rightScore = scores[rightTrait as keyof typeof scores] as number
    const total = leftScore + rightScore
    const leftPercentage = (leftScore / total) * 100
    
    const y = currentY + index * 80
    
    // 维度名称
    ctx.font = 'bold 28px Arial, sans-serif'
    ctx.fillStyle = '#333333'
    ctx.fillText(dim.name, 80, y)
    
    // 进度条背景
    ctx.fillStyle = '#f0f0f0'
    ctx.fillRect(80, y + 20, width - 160, 20)
    
    // 进度条填充
    ctx.fillStyle = '#667eea'
    ctx.fillRect(80, y + 20, (width - 160) * (leftPercentage / 100), 20)
    
    // 特质标签
    ctx.font = '20px Arial, sans-serif'
    ctx.fillStyle = '#666666'
    ctx.textAlign = 'left'
    ctx.fillText(TRAIT_NAMES[leftTrait as keyof typeof TRAIT_NAMES], 80, y + 60)
    ctx.textAlign = 'right'
    ctx.fillText(TRAIT_NAMES[rightTrait as keyof typeof TRAIT_NAMES], width - 80, y + 60)
  })
  
  currentY += dimensions.length * 80 + 40
  
  // 绘制优势特质
  ctx.font = 'bold 32px Arial, sans-serif'
  ctx.fillStyle = '#333333'
  ctx.textAlign = 'left'
  ctx.fillText('优势特质', 80, currentY)
  currentY += 50
  
  ctx.font = '24px Arial, sans-serif'
  result.analysis.strengths.slice(0, 3).forEach((strength, index) => {
    ctx.fillText(`• ${strength}`, 80, currentY + index * 35)
  })
  
  // 绘制底部信息
  ctx.font = '20px Arial, sans-serif'
  ctx.fillStyle = '#666666'
  ctx.textAlign = 'center'
  ctx.fillText('MIBT 人格测试 - 探索内心的世界', width / 2, height - 60)
  ctx.fillText(new Date().toLocaleDateString(), width / 2, height - 30)
}

// 生成结果分享图片
export const generateResultImage = async (result: TestResult): Promise<string> => {
  return new Promise((resolve, reject) => {
    try {
      // 对于小程序环境，使用 Taro 的 Canvas API
      const query = Taro.createSelectorQuery()
      query.select('#result-canvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res[0]) {
            reject(new Error('Canvas 元素未找到'))
            return
          }
          
          const canvas = res[0].node
          const ctx = canvas.getContext('2d')
          
          const dpr = Taro.getSystemInfoSync().pixelRatio
          canvas.width = 750 * dpr
          canvas.height = 1200 * dpr
          ctx.scale(dpr, dpr)
          
          drawResultImage(ctx, result, 750, 1200)
            .then(() => {
              // 小程序环境下生成临时文件
              Taro.canvasToTempFilePath({
                canvas,
                success: (res) => {
                  resolve(res.tempFilePath)
                },
                fail: (error) => {
                  reject(error)
                }
              })
            })
            .catch(reject)
        })
    } catch (error) {
      reject(error)
    }
  })
}

// H5 环境下的图片生成
export const generateResultImageH5 = async (result: TestResult): Promise<string> => {
  return new Promise((resolve, reject) => {
    try {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        reject(new Error('Canvas context not available'))
        return
      }
      
      canvas.width = 750
      canvas.height = 1200
      
      drawResultImage(ctx, result, canvas.width, canvas.height)
      
      // 生成图片 URL
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          resolve(url)
        } else {
          reject(new Error('Failed to generate image'))
        }
      }, 'image/png', 0.9)
      
    } catch (error) {
      reject(error)
    }
  })
}

// 下载图片
export const downloadImage = (imageUrl: string, filename: string = 'mibt-result.png') => {
  if (process.env.TARO_ENV === 'h5') {
    // H5 环境下载
    const link = document.createElement('a')
    link.href = imageUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  } else {
    // 小程序环境保存到相册
    Taro.saveImageToPhotosAlbum({
      filePath: imageUrl,
      success: () => {
        Taro.showToast({
          title: '已保存到相册',
          icon: 'success'
        })
      },
      fail: (error) => {
        console.error('保存失败:', error)
        Taro.showToast({
          title: '保存失败',
          icon: 'none'
        })
      }
    })
  }
}

// 分享图片
export const shareImage = async (result: TestResult) => {
  try {
    Taro.showLoading({
      title: '生成图片中...'
    })
    
    let imageUrl: string
    
    if (process.env.TARO_ENV === 'h5') {
      imageUrl = await generateResultImageH5(result)
    } else {
      imageUrl = await generateResultImage(result)
    }
    
    Taro.hideLoading()
    
    // 显示分享选项
    Taro.showActionSheet({
      itemList: ['下载图片', '分享给朋友'],
      success: (res) => {
        if (res.tapIndex === 0) {
          // 下载图片
          downloadImage(imageUrl)
        } else if (res.tapIndex === 1) {
          // 分享功能（小程序环境）
          if (process.env.TARO_ENV !== 'h5') {
            Taro.showShareMenu({
              withShareTicket: true
            })
          } else {
            // H5 环境提示
            Taro.showToast({
              title: '长按图片可保存分享',
              icon: 'none'
            })
          }
        }
      }
    })
    
    return imageUrl
    
  } catch (error) {
    Taro.hideLoading()
    console.error('生成图片失败:', error)
    Taro.showToast({
      title: '生成图片失败',
      icon: 'none'
    })
    throw error
  }
}