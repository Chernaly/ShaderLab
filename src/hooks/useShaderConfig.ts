import { useEffect } from 'react'
import { useShaderStore } from './useShaderStore'

const STORAGE_KEY = 'shaderlab-config'

export function useShaderConfig() {
  const { uniforms, setUniforms, currentShader, setCurrentShader } = useShaderStore()

  // 加载保存的配置
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const config = JSON.parse(saved)
        if (config.currentShader) {
          setCurrentShader(config.currentShader)
        }
        if (config.uniforms) {
          setUniforms(config.uniforms)
        }
      } catch (e) {
        console.error('Failed to load config:', e)
      }
    }
  }, [])

  // 保存配置
  const saveConfig = () => {
    const config = {
      currentShader,
      uniforms,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
    return config
  }

  // 导出配置为 JSON 文件
  const exportConfig = () => {
    const config = saveConfig()
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `shader-config-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  // 导入配置
  const importConfig = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target?.result as string)
        if (config.currentShader) {
          setCurrentShader(config.currentShader)
        }
        if (config.uniforms) {
          setUniforms(config.uniforms)
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
      } catch (err) {
        console.error('Failed to import config:', err)
      }
    }
    reader.readAsText(file)
  }

  // 清除保存的配置
  const clearConfig = () => {
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    saveConfig,
    exportConfig,
    importConfig,
    clearConfig,
  }
}
