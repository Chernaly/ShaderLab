import { useShaderStore } from '../../hooks/useShaderStore'
import { useShaderConfig } from '../../hooks/useShaderConfig'
import { useState, useRef } from 'react'

export function ControlPanel() {
  const { uniforms, updateUniform } = useShaderStore()
  const { saveConfig, exportConfig, importConfig, clearConfig } = useShaderConfig()
  const [showSaveToast, setShowSaveToast] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleSave = () => {
    saveConfig()
    setShowSaveToast(true)
    setTimeout(() => setShowSaveToast(false), 2000)
  }

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      importConfig(file)
    }
  }

  return (
    <div className="absolute top-4 right-4 w-72 glass-dark rounded-lg p-4 text-white">
      <h2 className="text-lg font-semibold mb-4 border-b border-white/20 pb-2">
        Shader Controls
      </h2>

      <div className="space-y-4">
        {/* Color Control */}
        <div>
          <label className="block text-sm mb-1 text-white/80">Base Color</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={uniforms.uColor}
              onChange={(e) => updateUniform('uColor', e.target.value)}
              className="w-8 h-8 rounded cursor-pointer border-0"
            />
            <span className="text-xs text-white/60">{uniforms.uColor}</span>
          </div>
        </div>

        {/* Frequency Control */}
        <div>
          <label className="block text-sm mb-1 text-white/80">
            Frequency: {uniforms.uFrequency.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.01"
            value={uniforms.uFrequency}
            onChange={(e) => updateUniform('uFrequency', parseFloat(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Amplitude Control */}
        <div>
          <label className="block text-sm mb-1 text-white/80">
            Amplitude: {uniforms.uAmplitude.toFixed(2)}
          </label>
          <input
            type="range"
            min="0"
            max="2"
            step="0.01"
            value={uniforms.uAmplitude}
            onChange={(e) => updateUniform('uAmplitude', parseFloat(e.target.value))}
            className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        {/* Config Actions */}
        <div className="pt-4 border-t border-white/20 space-y-2">
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition-colors"
            >
              保存配置
            </button>
            <button
              onClick={exportConfig}
              className="flex-1 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition-colors"
            >
              导出配置
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleImportClick}
              className="flex-1 px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition-colors"
            >
              导入配置
            </button>
            <button
              onClick={clearConfig}
              className="flex-1 px-3 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-sm transition-colors"
            >
              清除配置
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Save Toast */}
      {showSaveToast && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-green-500/80 rounded-lg text-sm animate-fade-in">
          配置已保存！
        </div>
      )}
    </div>
  )
}
