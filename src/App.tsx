import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { ShaderScene } from './components/Shader/ShaderScene'
import { ControlPanel } from './components/UI/ControlPanel'
import { Gallery } from './components/UI/Gallery'

function App() {
  return (
    <div className="relative w-full h-full">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 2] }}
        className="w-full h-full"
        dpr={[1, 2]}
      >
        <color attach="background" args={['#000000']} />
        <ShaderScene />
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={0.5}
          maxDistance={5}
        />
      </Canvas>

      {/* GUI Control Panel */}
      <ControlPanel />

      {/* Shader Gallery */}
      <Gallery />
    </div>
  )
}

export default App
