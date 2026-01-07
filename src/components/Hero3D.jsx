import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function makeStarTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.8)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function WarpStars({
  count = 7000,
  spread = 600, // how wide the star field is (x/z)
  top = 220, // reset point
  bottom = -220, // when a star goes below this, reset it
  accel = 0.02, // acceleration (like the tutorial) :contentReference[oaicite:1]{index=1}
  baseSize = 0.7, // star size (like the tutorial) :contentReference[oaicite:2]{index=2}
}) {
  const pointsRef = useRef();

  const { positions, velocities, accelerations, texture } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    const accelerations = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3 + 0] = (Math.random() - 0.5) * spread; // x
      positions[i3 + 1] = (Math.random() - 0.5) * spread; // y
      positions[i3 + 2] = (Math.random() - 0.5) * spread; // z

      velocities[i] = 0;
      accelerations[i] = accel * (0.6 + Math.random() * 0.8);
    }

    return { positions, velocities, accelerations, texture: makeStarTexture() };
  }, [count, spread, accel]);

  useFrame((state, delta) => {
    const geom = pointsRef.current.geometry;
    const posAttr = geom.getAttribute("position");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // velocity += acceleration; y -= velocity (tutorial logic) :contentReference[oaicite:3]{index=3}
      velocities[i] += accelerations[i] * (delta * 60);
      positions[i3 + 1] -= velocities[i] * (delta * 60);

      // reset if behind camera (tutorial logic) :contentReference[oaicite:4]{index=4}
      if (positions[i3 + 1] < bottom) {
        positions[i3 + 1] = top;
        velocities[i] = 0;

        // respawn x/z a bit for variation
        positions[i3 + 0] = (Math.random() - 0.5) * spread;
        positions[i3 + 2] = (Math.random() - 0.5) * spread;
      }
    }

    posAttr.needsUpdate = true;

    // tiny cinematic rotation like tutorial :contentReference[oaicite:5]{index=5}
    pointsRef.current.rotation.y += 0.002;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          itemSize={3}
          count={positions.length / 3}
        />
      </bufferGeometry>

      <pointsMaterial
        color={0xaaaaaa}
        size={baseSize}
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

export default function Hero3D() {
  return (
    <div style={{ height: "100%" }}>
      <Canvas camera={{ fov: 60, near: 1, far: 1000, position: [0, 0, 1] }}>
        {/* Rotate camera up like the tutorial (Math.PI/2) :contentReference[oaicite:6]{index=6} */}
        <group rotation={[Math.PI / 2, 0, 0]}>
          <WarpStars />
        </group>

        <ambientLight intensity={0.15} />
        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
