import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useShaderStore } from '../../hooks/useShaderStore'

export function ShaderScene() {
  const { uniforms } = useShaderStore()
  const { size } = useThree()
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  // 创建 shader material
  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;

        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uResolution;
        uniform vec2 uMouse;
        uniform vec3 uColor;
        uniform float uFrequency;
        uniform float uAmplitude;

        varying vec2 vUv;
        varying vec3 vPosition;

        // 简单的噪声函数
        float noise(vec2 st) {
          return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453123);
        }

        void main() {
          vec2 uv = vUv;

          // 创建动态波纹效果
          float wave = sin(uv.x * uFrequency + uTime) * uAmplitude;
          wave += sin(uv.y * uFrequency * 0.8 + uTime * 1.2) * uAmplitude * 0.5;

          // 混合颜色
          vec3 color1 = uColor;
          vec3 color2 = vec3(0.1, 0.2, 0.4);
          vec3 color3 = vec3(0.8, 0.2, 0.3);

          float mixFactor = (wave + 1.0) / 2.0;
          vec3 finalColor = mix(color2, color1, mixFactor);
          finalColor = mix(finalColor, color3, sin(uv.y * 10.0 + uTime) * 0.2 + 0.2);

          gl_FragColor = vec4(finalColor, 1.0);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(size.width, size.height) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColor: { value: new THREE.Color(uniforms.uColor) },
        uFrequency: { value: uniforms.uFrequency },
        uAmplitude: { value: uniforms.uAmplitude },
      },
    })
  }, [])

  // 更新 uniforms
  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime
      materialRef.current.uniforms.uResolution.value.set(size.width, size.height)
      materialRef.current.uniforms.uColor.value.set(uniforms.uColor)
      materialRef.current.uniforms.uFrequency.value = uniforms.uFrequency
      materialRef.current.uniforms.uAmplitude.value = uniforms.uAmplitude
    }
  })

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <primitive object={shaderMaterial} ref={materialRef} />
    </mesh>
  )
}
