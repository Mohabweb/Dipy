import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Burger } from './Burger';
import { EmbersPoints } from './EmbersPoints';

interface HeroBurgerCanvasProps {
  hoverHint: string;
  modelUrl?: string;
}

/**
 * Interactive 3D Hero Burger stage.
 * - Caps DPR at [1, 1.5]
 * - Pauses loop to "demand" when off-screen via IntersectionObserver
 * - Uses procedural Lightformer Environment (zero external HDR fetch)
 */
export default function HeroBurgerCanvas({ hoverHint, modelUrl }: HeroBurgerCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointerOffset({ x: nx, y: ny });
    setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      className="hero-3d-stage"
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D Dipy Burger"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0.32, 4.35], fov: 35 }}
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.65} color="#fff1dc" />
        <directionalLight
          position={[3.5, 4.5, 3.5]}
          intensity={1.9}
          color="#ffe6c7"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        {/* Rim light for charcoal poster pop */}
        <directionalLight position={[-3.5, 2.2, -3]} intensity={1.3} color="#ff8e3c" />

        <Environment resolution={128}>
          <Lightformer
            form="ring"
            intensity={1.6}
            color="#fff1dc"
            position={[0, 3, 2]}
            scale={[4, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#f47b20"
            position={[-3, 1, -2]}
            scale={[4, 2, 1]}
          />
        </Environment>

        <Burger model={modelUrl} pointerOffset={pointerOffset} scale={1.06} />
        <EmbersPoints count={36} />

        <ContactShadows
          position={[0, -0.82, 0]}
          opacity={0.45}
          scale={4.2}
          blur={2.2}
          far={2.4}
          frames={1}
          color="#2a0507"
        />
      </Canvas>

      {hovered && (
        <span
          className="hero-3d-tooltip"
          style={{
            transform: `translate3d(${cursorPos.x + 12}px, ${cursorPos.y - 26}px, 0)`
          }}
        >
          {hoverHint}
        </span>
      )}
    </div>
  );
}
