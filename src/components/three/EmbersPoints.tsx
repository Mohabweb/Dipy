import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface EmbersPointsProps {
  count?: number;
}

/**
 * Lightweight floating charcoal embers particle Points system (capped count).
 */
export function EmbersPoints({ count = 42 }: EmbersPointsProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 5) * 0.4;
      const radius = 1.2 + ((i * 7) % 10) * 0.11;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = ((i % 12) - 6) * 0.26;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.7;
      speeds[i] = 0.25 + ((i * 13) % 10) * 0.04;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));

    const mat = new THREE.PointsMaterial({
      color: '#FFB040',
      size: 0.065,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const speeds = geometry.attributes.aSpeed as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + speeds.getX(i) * delta * 1.1;
      if (y > 1.7) y = -1.5;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    pointsRef.current.rotation.y += delta * 0.12;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
