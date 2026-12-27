import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer } from "@react-three/drei";
import { Component, useEffect, useLayoutEffect, useMemo, type ReactNode } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom, Vignette, ToneMapping } from "@react-three/postprocessing";
import type { Bar } from "@/lib/market";

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() { return this.state.failed ? <div className="scene-fallback">3D is unavailable on this device. Switch to Candles to view the same data.</div> : this.props.children; }
}

function Ground() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(30, 30, 40, 40);
    const position = g.getAttribute("position");
    const colors = [];
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i);
      const variation = 0.6 + 0.4 * (Math.sin(x * 2.4) * Math.cos(y * 1.7) + 1) / 2;
      colors.push(0.035 * variation, 0.07 * variation, 0.078 * variation);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return g;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.36, 0]} receiveShadow><meshStandardMaterial vertexColors roughness={0.65} metalness={0.35} /></mesh>;
}

function Bars({ bars, onReady }: { bars: Bar[]; onReady: () => void }) {
  const sliced = bars.slice(-40);
  const min = Math.min(...sliced.map((b) => b.l));
  const max = Math.max(...sliced.map((b) => b.h));
  const scale = Math.max(max - min, 0.0001);
  const objects = useMemo(() => sliced.map((b, i) => {
    const bodyHeight = Math.max(0.05, Math.abs(b.c - b.o) / scale * 5);
    return { x: (i - 20) * 0.35, y: (Math.min(b.c, b.o) - min) / scale * 5 + bodyHeight / 2, h: bodyHeight, high: (b.h - min) / scale * 5, low: (b.l - min) / scale * 5, up: b.c >= b.o };
  }), [bars, min, scale]);
  const { gl } = useThree();
  useLayoutEffect(() => { gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.5)); }, [gl]);
  useEffect(onReady, [onReady]);
  return <group>
    {objects.map((b, i) => <group key={i} position={[b.x, 0, 0]}>
      <mesh position={[0, b.y, 0]} castShadow><boxGeometry args={[0.18, b.h, 0.18]} /><meshStandardMaterial color={b.up ? "#37d4b0" : "#e26a78"} metalness={0.65} roughness={0.2} emissive={b.up ? "#145649" : "#461b23"} emissiveIntensity={0.3} /></mesh>
      <mesh position={[0, (b.high + b.low) / 2, 0]}><boxGeometry args={[0.015, b.high - b.low, 0.015]} /><meshBasicMaterial color={b.up ? "#52dabc" : "#eb818a"} /></mesh>
      <mesh position={[0, -0.2, 1.4]}><boxGeometry args={[0.18, 0.12, 0.2 + (sliced[i]?.v ?? 0) / 100000]} /><meshStandardMaterial color={b.up ? "#215951" : "#60313c"} /></mesh>
    </group>)}
    <gridHelper args={[20, 40, "#304d53", "#192b30"]} position={[0, -0.35, 0]} />
    <Ground />
  </group>;
}

export default function MarketTerrain({ bars }: { bars: Bar[] }) {
  return <div className="terrain"><SceneBoundary><Canvas shadows frameloop="demand" dpr={[1, 1.5]} camera={{ position: [11, 9, 15], fov: 38, near: 0.1, far: 100 }} onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; }}>
    <color attach="background" args={["#0e1417"]} />
    <fog attach="fog" args={["#0e1417", 25, 65]} />
    <directionalLight position={[5, 10, 8]} intensity={3} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={10} shadow-camera-bottom={-10} />
    <Environment resolution={64}><Lightformer intensity={3} position={[0, 7, -3]} scale={[20, 5, 1]} color="#a9dfdc" /><Lightformer intensity={2} position={[-7, 3, 0]} scale={8} color="#6b9fab" /></Environment>
    <Bars bars={bars} onReady={() => { const el = document.querySelector(".terrain"); if (el) el.setAttribute("data-scene-ready", "true"); }} />
    <EffectComposer multisampling={0}><Bloom intensity={0.22} luminanceThreshold={1.1} mipmapBlur /><Vignette eskil={false} offset={0.15} darkness={0.25} /><ToneMapping /></EffectComposer>
    <OrbitControls makeDefault enablePan enableZoom minDistance={6} maxDistance={35} maxPolarAngle={Math.PI / 2.1} />
  </Canvas></SceneBoundary><div className="terrain-label">3D PRICE STRUCTURE <span>Drag to rotate · Scroll to zoom</span></div></div>;
}
