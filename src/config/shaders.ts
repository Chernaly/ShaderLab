export interface ShaderPreset {
  id: string
  name: string
  description: string
  thumbnail: string
  uniforms: {
    uColor: string
    uFrequency: number
    uAmplitude: number
  }
  vertexShader?: string
  fragmentShader?: string
}

export const shaderPresets: ShaderPreset[] = [
  {
    id: 'basic',
    name: 'Basic Wave',
    description: '基础波纹效果',
    thumbnail: '🌊',
    uniforms: {
      uColor: '#ff6b6b',
      uFrequency: 1.0,
      uAmplitude: 0.5,
    },
  },
  {
    id: 'plasma',
    name: 'Plasma Flow',
    description: '等离子流动',
    thumbnail: '🔥',
    uniforms: {
      uColor: '#ff4500',
      uFrequency: 2.0,
      uAmplitude: 0.8,
    },
  },
  {
    id: 'ocean',
    name: 'Deep Ocean',
    description: '深海波动',
    thumbnail: '🌊',
    uniforms: {
      uColor: '#0077be',
      uFrequency: 0.5,
      uAmplitude: 0.3,
    },
  },
  {
    id: 'aurora',
    name: 'Aurora',
    description: '极光效果',
    thumbnail: '✨',
    uniforms: {
      uColor: '#00ff88',
      uFrequency: 1.5,
      uAmplitude: 0.6,
    },
  },
  {
    id: 'nebula',
    name: 'Nebula',
    description: '星云效果',
    thumbnail: '🌌',
    uniforms: {
      uColor: '#9b59b6',
      uFrequency: 0.8,
      uAmplitude: 0.7,
    },
  },
]
