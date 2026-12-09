import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Center, OrbitControls, useGLTF } from '@react-three/drei'

export const KEYPAD_MODEL_PATH = '/models/lowkey-keypad.glb'

const CHARCOAL = '#1a1c18'
const LCD = '#c7d3a0'
const FILL = '#f0f2ea'

type LoadState = 'checking' | 'missing' | 'ready'

export default function KeypadViewer() {
  const [state, setState] = useState<LoadState>('checking')

  useEffect(() => {
    let cancelled = false
    fetch(KEYPAD_MODEL_PATH, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled) setState(res.ok ? 'ready' : 'missing')
      })
      .catch(() => {
        if (!cancelled) setState('missing')
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (state === 'checking') {
    return (
      <div
        className="flex h-64 items-center justify-center text-[13px] text-lcd"
        style={{ background: CHARCOAL }}
      >
        Checking for model...
      </div>
    )
  }

  if (state === 'missing') {
    return (
      <div
        className="flex h-64 flex-col items-center justify-center gap-2 px-6 text-center"
        style={{ background: CHARCOAL }}
      >
        <p className="max-w-[42ch] text-[14px] leading-relaxed text-lcd">
          Drop your Inventor .glb here as{' '}
          <span className="font-mono text-[13px]">public/models/lowkey-keypad.glb</span>
        </p>
        <p className="max-w-[42ch] text-[12px] leading-relaxed text-lcd-mid">
          Matte black T9 clamp keypad - no placeholder mesh until the export is in place.
        </p>
      </div>
    )
  }

  return (
    <div className="relative h-64 overflow-hidden" style={{ background: CHARCOAL }}>
      <Canvas
        camera={{ position: [0.28, 0.18, 0.42], fov: 32, near: 0.01, far: 50 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={[CHARCOAL]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[2.4, 3.2, 1.8]} intensity={1.05} color={FILL} />
        <directionalLight position={[-2.2, 0.8, -1.4]} intensity={0.28} color={LCD} />
        <Suspense fallback={null}>
          <KeypadModel />
        </Suspense>
        <OrbitControls
          makeDefault
          enablePan={false}
          minDistance={0.18}
          maxDistance={1.4}
          target={[0, 0, 0]}
        />
      </Canvas>
      <p className="pointer-events-none absolute bottom-3 left-3 bg-lcd px-2 py-1 font-pixel text-[12px] leading-[16px] text-lcd-ink">
        Lowkey Keypad: future hardware concept
      </p>
    </div>
  )
}

function KeypadModel() {
  const { scene } = useGLTF(KEYPAD_MODEL_PATH)
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  )
}
