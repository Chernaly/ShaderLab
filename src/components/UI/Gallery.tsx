import { useShaderStore } from '../../hooks/useShaderStore'
import { shaderPresets } from '../../config/shaders'
import { motion } from 'framer-motion'

export function Gallery() {
  const { currentShader, setCurrentShader, setUniforms } = useShaderStore()

  const handleSelectShader = (presetId: string) => {
    const preset = shaderPresets.find((p) => p.id === presetId)
    if (preset) {
      setCurrentShader(presetId)
      setUniforms(preset.uniforms)
    }
  }

  return (
    <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 glass-dark rounded-lg p-4 text-white">
      <h2 className="text-lg font-semibold mb-3 border-b border-white/20 pb-2">
        Shader Gallery
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-1 gap-2 max-h-64 overflow-y-auto">
        {shaderPresets.map((preset) => (
          <motion.button
            key={preset.id}
            onClick={() => handleSelectShader(preset.id)}
            className={`p-3 rounded-lg text-left transition-all ${
              currentShader === preset.id
                ? 'bg-white/20 border-white/40'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
            } border`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">{preset.thumbnail}</span>
              <div>
                <div className="font-medium text-sm">{preset.name}</div>
                <div className="text-xs text-white/60">{preset.description}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
