import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

export interface BurgerProps {
  /** Optional path to a .glb model to replace the procedural burger */
  model?: string;
  /** 0 = assembled burger, 1 = exploded layers for scroll story */
  explodeProgress?: number;
  /** Interactive pointer offset (-1..1) */
  pointerOffset?: { x: number; y: number };
  /** Base scale */
  scale?: number;
  /** Enable idle gentle float & spin */
  idleAnimate?: boolean;
}

function createGrillTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#6A2A18';
  ctx.fillRect(0, 0, 256, 256);

  // Organic char speckles
  for (let i = 0; i < 900; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const px = Math.abs(x) * 256;
    const py = Math.abs(y) * 256;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(32, 9, 5, 0.55)' : 'rgba(116, 48, 28, 0.4)';
    ctx.fillRect(px, py, 4, 4);
  }

  // Diagonal charcoal grill sear stripes
  ctx.strokeStyle = 'rgba(24, 6, 3, 0.85)';
  ctx.lineWidth = 10;
  for (let offset = -256; offset < 512; offset += 36) {
    ctx.beginPath();
    ctx.moveTo(offset, 0);
    ctx.lineTo(offset + 256, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function CustomGlbBurger({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

/**
 * Isolated procedural 3D Dipy Burger component.
 * Accepts `model` prop to swap in a GLB asset later without touching scenes.
 */
export function Burger({
  model,
  explodeProgress = 0,
  pointerOffset = { x: 0, y: 0 },
  scale = 1,
  idleAnimate = true
}: BurgerProps) {
  const rootRef = useRef<THREE.Group>(null);
  const topBunRef = useRef<THREE.Group>(null);
  const tomatoRef = useRef<THREE.Group>(null);
  const lettuceRef = useRef<THREE.Mesh>(null);
  const cheddarRef = useRef<THREE.Mesh>(null);
  const pattyRef = useRef<THREE.Mesh>(null);
  const sauceRef = useRef<THREE.Group>(null);
  const bottomBunRef = useRef<THREE.Mesh>(null);
  const sesameRef = useRef<THREE.InstancedMesh>(null);

  const grillTexture = useMemo(() => createGrillTexture(), []);

  // Geometries memoized and cleanly disposed on unmount
  const geometries = useMemo(() => {
    // 1. Top Bun (Lathe dome)
    const topPts: THREE.Vector2[] = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const angle = t * Math.PI * 0.5;
      const r = Math.cos(angle) * 1.08;
      const y = Math.sin(angle) * 0.62;
      topPts.push(new THREE.Vector2(r, y));
    }
    topPts.push(new THREE.Vector2(0, 0));
    const topBunGeo = new THREE.LatheGeometry(topPts, 40);

    // 2. Bottom Bun (Lathe flat-top cushion)
    const botPts: THREE.Vector2[] = [
      new THREE.Vector2(0, -0.32),
      new THREE.Vector2(0.84, -0.32),
      new THREE.Vector2(1.02, -0.24),
      new THREE.Vector2(1.06, -0.06),
      new THREE.Vector2(1.02, 0.04),
      new THREE.Vector2(0, 0.04)
    ];
    const bottomBunGeo = new THREE.LatheGeometry(botPts, 40);

    // 3. Sesame seed ellipsoid
    const sesameGeo = new THREE.SphereGeometry(0.032, 10, 8);
    sesameGeo.scale(0.85, 0.48, 1.55);

    // 4. Tomato disc
    const tomatoGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.085, 28);

    // 5. Wavy displaced Lettuce
    const lettuceGeo = new THREE.CylinderGeometry(1.16, 1.12, 0.055, 56, 1);
    const lPos = lettuceGeo.attributes.position;
    for (let i = 0; i < lPos.count; i++) {
      const x = lPos.getX(i);
      const y = lPos.getY(i);
      const z = lPos.getZ(i);
      const dist = Math.hypot(x, z);
      if (dist > 0.35) {
        const ang = Math.atan2(z, x);
        const wave = Math.sin(ang * 9) * 0.065 + Math.cos(ang * 5) * 0.035;
        const radialRipple = 1 + Math.sin(ang * 7) * 0.055;
        lPos.setX(i, x * radialRipple);
        lPos.setZ(i, z * radialRipple);
        lPos.setY(i, y + wave * (dist / 1.16));
      }
    }
    lettuceGeo.computeVertexNormals();

    // 6. Cheddar square with corner melt droop
    const cheddarGeo = new THREE.BoxGeometry(1.72, 0.068, 1.72, 20, 1, 20);
    const cPos = cheddarGeo.attributes.position;
    for (let i = 0; i < cPos.count; i++) {
      const x = cPos.getX(i);
      const y = cPos.getY(i);
      const z = cPos.getZ(i);
      const r = Math.hypot(x, z);
      const droop = Math.max(0, r - 0.72) ** 1.75 * 0.34;
      cPos.setY(i, y - droop);
    }
    cheddarGeo.computeVertexNormals();

    // 7. Charcoal Patty with slight organic irregularity
    const pattyGeo = new THREE.CylinderGeometry(1.06, 1.08, 0.34, 44, 3);
    const pPos = pattyGeo.attributes.position;
    for (let i = 0; i < pPos.count; i++) {
      const x = pPos.getX(i);
      const z = pPos.getZ(i);
      const ang = Math.atan2(z, x);
      const jitter = 1 + Math.sin(ang * 11) * 0.02 + Math.cos(ang * 7) * 0.015;
      pPos.setX(i, x * jitter);
      pPos.setZ(i, z * jitter);
    }
    pattyGeo.computeVertexNormals();

    // 8. Smoked Sauce & Caramelized Onion ring
    const sauceRingGeo = new THREE.TorusGeometry(0.86, 0.085, 14, 44);
    sauceRingGeo.rotateX(Math.PI / 2);

    return {
      topBunGeo,
      bottomBunGeo,
      sesameGeo,
      tomatoGeo,
      lettuceGeo,
      cheddarGeo,
      pattyGeo,
      sauceRingGeo
    };
  }, []);

  const materials = useMemo(
    () => ({
      bunMat: new THREE.MeshStandardMaterial({
        color: '#DA8A3A',
        roughness: 0.44,
        metalness: 0.04
      }),
      sesameMat: new THREE.MeshStandardMaterial({
        color: '#FFF1DC',
        roughness: 0.55
      }),
      tomatoMat: new THREE.MeshStandardMaterial({
        color: '#D8251C',
        roughness: 0.25,
        metalness: 0.04
      }),
      lettuceMat: new THREE.MeshStandardMaterial({
        color: '#52B734',
        roughness: 0.52
      }),
      cheddarMat: new THREE.MeshStandardMaterial({
        color: '#F8A11B',
        roughness: 0.26,
        metalness: 0.05
      }),
      pattyMat: new THREE.MeshStandardMaterial({
        map: grillTexture,
        roughness: 0.78,
        metalness: 0.05
      }),
      sauceMat: new THREE.MeshStandardMaterial({
        color: '#DE5A1B',
        roughness: 0.22,
        metalness: 0.08
      })
    }),
    [grillTexture]
  );

  // Position 52 sesame seeds on the top bun surface using a golden spiral
  useEffect(() => {
    const mesh = sesameRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const count = 52;
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count;
      const phi = Math.acos(1 - t * 0.72); // keep seeds on upper dome
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      const r = 1.07 * Math.sin(phi);
      const y = 0.62 * Math.cos(phi) + 0.008;
      const x = r * Math.cos(theta);
      const z = r * Math.sin(theta);

      dummy.position.set(x, y, z);
      dummy.lookAt(x * 2, y * 2.5, z * 2);
      dummy.rotateX(Math.PI / 2);
      dummy.rotateZ(theta);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  // Clean GPU resource disposal on unmount
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
      grillTexture.dispose();
    };
  }, [geometries, materials, grillTexture]);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const t = state.clock.elapsedTime;

    // Smooth pointer follow + gentle idle float/spin
    const targetRotY = pointerOffset.x * 0.55 + (idleAnimate ? Math.sin(t * 0.45) * 0.28 : 0);
    const targetRotX = -pointerOffset.y * 0.25 + 0.14;

    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, 1 - Math.exp(-6 * delta));
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, 1 - Math.exp(-6 * delta));
    rootRef.current.position.y = idleAnimate ? Math.sin(t * 1.4) * 0.065 : 0;

    // Layer heights (assembled baseline + exploded spread)
    const exp = explodeProgress;
    if (topBunRef.current) {
      topBunRef.current.position.y = THREE.MathUtils.lerp(topBunRef.current.position.y, 0.36 + exp * 1.35, 0.16);
    }
    if (tomatoRef.current) {
      tomatoRef.current.position.y = THREE.MathUtils.lerp(tomatoRef.current.position.y, 0.31 + exp * 0.92, 0.16);
    }
    if (lettuceRef.current) {
      lettuceRef.current.position.y = THREE.MathUtils.lerp(lettuceRef.current.position.y, 0.22 + exp * 0.55, 0.16);
    }
    if (cheddarRef.current) {
      cheddarRef.current.position.y = THREE.MathUtils.lerp(cheddarRef.current.position.y, 0.15 + exp * 0.2, 0.16);
    }
    if (pattyRef.current) {
      pattyRef.current.position.y = THREE.MathUtils.lerp(pattyRef.current.position.y, -0.04 - exp * 0.18, 0.16);
    }
    if (sauceRef.current) {
      sauceRef.current.position.y = THREE.MathUtils.lerp(sauceRef.current.position.y, -0.22 - exp * 0.58, 0.16);
    }
    if (bottomBunRef.current) {
      bottomBunRef.current.position.y = THREE.MathUtils.lerp(bottomBunRef.current.position.y, -0.31 - exp * 1.0, 0.16);
    }
  });

  if (model) {
    return (
      <group ref={rootRef} scale={scale}>
        <CustomGlbBurger url={model} />
      </group>
    );
  }

  return (
    <group ref={rootRef} scale={scale}>
      {/* Top Sesame Bun */}
      <group ref={topBunRef} position={[0, 0.36, 0]}>
        <mesh geometry={geometries.topBunGeo} material={materials.bunMat} castShadow receiveShadow />
        <instancedMesh
          ref={sesameRef}
          args={[geometries.sesameGeo, materials.sesameMat, 52]}
          castShadow
        />
      </group>

      {/* Tomato Slices */}
      <group ref={tomatoRef} position={[0, 0.31, 0]}>
        <mesh
          geometry={geometries.tomatoGeo}
          material={materials.tomatoMat}
          position={[-0.38, 0, 0.24]}
          rotation={[0.04, 0, 0.06]}
          castShadow
        />
        <mesh
          geometry={geometries.tomatoGeo}
          material={materials.tomatoMat}
          position={[0.36, 0.02, -0.18]}
          rotation={[-0.04, 0, -0.05]}
          castShadow
        />
      </group>

      {/* Wavy Lettuce */}
      <mesh
        ref={lettuceRef}
        geometry={geometries.lettuceGeo}
        material={materials.lettuceMat}
        position={[0, 0.22, 0]}
        castShadow
        receiveShadow
      />

      {/* Melted Cheddar Square */}
      <mesh
        ref={cheddarRef}
        geometry={geometries.cheddarGeo}
        material={materials.cheddarMat}
        position={[0, 0.15, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
      />

      {/* Charcoal-Grilled Patty */}
      <mesh
        ref={pattyRef}
        geometry={geometries.pattyGeo}
        material={materials.pattyMat}
        position={[0, -0.04, 0]}
        castShadow
        receiveShadow
      />

      {/* Smoked Boston Sauce Ring */}
      <group ref={sauceRef} position={[0, -0.22, 0]}>
        <mesh geometry={geometries.sauceRingGeo} material={materials.sauceMat} />
      </group>

      {/* Bottom Bun */}
      <mesh
        ref={bottomBunRef}
        geometry={geometries.bottomBunGeo}
        material={materials.bunMat}
        position={[0, -0.31, 0]}
        castShadow
        receiveShadow
      />
    </group>
  );
}
