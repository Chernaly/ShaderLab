import { create } from 'zustand'

interface Uniforms {
  uColor: string
  uFrequency: number
  uAmplitude: number
}

interface ShaderState {
  currentShader: string
  uniforms: Uniforms
  setCurrentShader: (shader: string) => void
  updateUniform: (key: keyof Uniforms, value: number | string) => void
  setUniforms: (uniforms: Partial<Uniforms>) => void
}

export const useShaderStore = create<ShaderState>((set) => ({
  currentShader: 'basic',
  uniforms: {
    uColor: '#ff6b6b',
    uFrequency: 1.0,
    uAmplitude: 0.5,
  },
  setCurrentShader: (shader) => set({ currentShader: shader }),
  updateUniform: (key, value) =>
    set((state) => ({
      uniforms: {
        ...state.uniforms,
        [key]: value,
      },
    })),
  setUniforms: (uniforms) =>
    set((state) => ({
      uniforms: {
        ...state.uniforms,
        ...uniforms,
      },
    })),
}))
