"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { RefObject, useRef } from "react";
import type { Group } from "three";
import { Tree } from "./tree-canvas";

const GAP = 11; // world distance between chapters
const SKIN = "#c98f68", HAIR = "#1c130f", TOP = "#d9694c", JEANS = "#34507a", SHOE = "#f4f1ea";

type Vec = [number, number, number];

function Ball({ at, r, color, scale }: { at: Vec; r: number; color: string; scale?: Vec }) {
  return (
    <mesh position={at} scale={scale}>
      <sphereGeometry args={[r, 24, 24]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

function Pill({ at, r, len, color, tilt = 0 }: { at: Vec; r: number; len: number; color: string; tilt?: number }) {
  return (
    <mesh position={at} rotation={[0, 0, tilt]}>
      <capsuleGeometry args={[r, len, 8, 16]} />
      <meshStandardMaterial color={color} roughness={0.75} />
    </mesh>
  );
}

// faces +x, feet at y = 0
function Figure({ limbs }: { limbs: RefObject<(Group | null)[]> }) {
  const limb = (i: number) => (el: Group | null) => { limbs.current[i] = el; };
  return (
    <>
      {[-0.13, 0.13].map((z, i) => (
        <group key={z} ref={limb(i)} position={[0, 0.9, z]}>
          <Pill at={[0, -0.4, 0]} r={0.1} len={0.62} color={JEANS} />
          <Ball at={[0.07, -0.83, 0]} r={0.1} color={SHOE} scale={[1.6, 0.7, 1]} />
        </group>
      ))}
      <Pill at={[0, 1.2, 0]} r={0.22} len={0.34} color={TOP} />
      <Pill at={[-0.25, 1.22, 0]} r={0.14} len={0.24} color={HAIR} />
      {[-0.3, 0.3].map((z, i) => (
        <group key={z} ref={limb(i + 2)} position={[0, 1.42, z]}>
          <Pill at={[0, -0.14, 0]} r={0.075} len={0.18} color={TOP} />
          <Pill at={[0, -0.42, 0]} r={0.055} len={0.28} color={SKIN} />
        </group>
      ))}
      <Ball at={[0, 1.82, 0]} r={0.24} color={SKIN} />
      <Ball at={[-0.05, 1.89, 0]} r={0.26} color={HAIR} />
      <Pill at={[-0.24, 1.62, 0]} r={0.12} len={0.44} color={HAIR} tilt={-0.3} />
      {[-0.09, 0.09].map((z) => <Ball key={z} at={[0.22, 1.81, z]} r={0.028} color={HAIR} />)}
    </>
  );
}

type Props = { road: RefObject<HTMLElement | null>; chapters: number; onChapter: (i: number) => void };

function World({ road, chapters, onChapter }: Props) {
  const walker = useRef<Group>(null);
  const limbs = useRef<(Group | null)[]>([]);
  const still = useRef({ rot: 0.6, down: true }); // stops the reused tree from spinning
  const at = useRef({ x: 0, step: 0 });

  useFrame(({ camera, size }, dt) => {
    const el = road.current;
    if (!el || !walker.current) return;
    const span = el.offsetHeight - window.innerHeight;
    const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / span || 0));
    onChapter(Math.round(p * (chapters - 1)));

    const before = at.current.x;
    at.current.x += (p * (chapters - 1) * GAP - before) * Math.min(1, dt * 6);
    const speed = (at.current.x - before) / Math.max(dt, 0.001);
    at.current.step += Math.abs(at.current.x - before) * 3.2;
    const moving = Math.min(1, Math.abs(speed) / 1.5);
    const swing = Math.sin(at.current.step) * 0.6 * moving;

    walker.current.position.x = at.current.x;
    // three quarter view standing, side view while walking
    const facing = !moving ? -0.9 : speed < 0 ? -Math.PI + 0.25 : -0.25;
    walker.current.rotation.y += (facing - walker.current.rotation.y) * Math.min(1, dt * 8);
    limbs.current.forEach((g, i) => g && (g.rotation.z = swing * (i === 0 || i === 3 ? 1 : -1)));

    // pull back on narrow screens so about 5.6 units stay in view
    const z = Math.max(9, 5.6 / (0.768 * (size.width / size.height)));
    camera.position.set(at.current.x + 1.3, z * 0.23 + 0.3, z);
    camera.lookAt(camera.position.x, z * 0.23, 0);
  });

  const tree = (chapter: number, bare = false) => (
    // Tree draws itself from y = -2.6, so lift it back to the ground
    <group position={[chapter * GAP + 2.6, 2.6 * 0.8, -1.5]} scale={0.8}>
      <Tree total={2138} levels={[]} drag={still} animate={false} bare={bare} />
    </group>
  );

  return (
    <>
      {tree(0)}
      {tree(1, true)}
      <group position={[3 * GAP + 1.8, 0, 0]}>
        <Pill at={[0, 0.25, 0]} r={0.04} len={0.4} color="#4f8f45" />
        <Ball at={[-0.17, 0.52, 0]} r={0.17} color="#7fbf6a" scale={[1.3, 0.5, 0.8]} />
        <Ball at={[0.17, 0.56, 0]} r={0.17} color="#7fbf6a" scale={[1.3, 0.5, 0.8]} />
      </group>
      <mesh position={[1.5 * GAP, -3, -1]}>
        <boxGeometry args={[6 * GAP, 6, 7]} />
        <meshStandardMaterial color="#6f8f5f" roughness={1} />
      </mesh>
      <group ref={walker}><Figure limbs={limbs} /></group>
    </>
  );
}

export default function StoryCanvas(props: Props) {
  return (
    <Canvas camera={{ fov: 42 }} dpr={[1, 2]}>
      <ambientLight intensity={0.9} />
      <hemisphereLight args={["#fff2e6", "#3a4a3a", 0.7]} />
      <directionalLight position={[4, 7, 5]} intensity={2} />
      <World {...props} />
    </Canvas>
  );
}
