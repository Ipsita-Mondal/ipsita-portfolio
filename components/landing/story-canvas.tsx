"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { RefObject, useRef } from "react";
import { CatmullRomCurve3, DoubleSide, type Group, Vector3 } from "three";
import { Tree } from "./tree-canvas";

const GAP = 11; // world distance between chapters
const SKIN = "#b9815c", HAIR = "#120d0c", BLAZER = "#1b1b20", SHIRT = "#f5f3ee", TROUSERS = "#26262c", SHOE = "#0f0f12", LIP = "#8f4a45";

type Vec = [number, number, number];

function Ball({ at, r, color, scale }: { at: Vec; r: number; color: string; scale?: Vec }) {
  return (
    <mesh position={at} scale={scale}>
      <sphereGeometry args={[r, 24, 24]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

function Pill({ at, r, len, color, tilt = 0, scale }: { at: Vec; r: number; len: number; color: string; tilt?: number; scale?: Vec }) {
  return (
    <mesh position={at} rotation={[0, 0, tilt]} scale={scale}>
      <capsuleGeometry args={[r, len, 8, 16]} />
      <meshStandardMaterial color={color} roughness={0.75} />
    </mesh>
  );
}

// wavy locks from the centre parting, over each shoulder and onto the chest; [x, y, |z|]
const LOCKS = [
  { r: 0.055, path: [[0.1, 2.08, 0.015], [0.14, 1.98, 0.17], [0.07, 1.78, 0.24], [0.13, 1.57, 0.21], [0.25, 1.36, 0.17], [0.24, 1.17, 0.14], [0.25, 0.98, 0.17]] },
  { r: 0.07, path: [[0.02, 2.09, 0.02], [0.03, 1.97, 0.21], [-0.02, 1.74, 0.25], [0.06, 1.52, 0.27], [0.17, 1.33, 0.22], [0.2, 1.08, 0.22]] },
  { r: 0.1, path: [[-0.06, 2.06, 0.03], [-0.12, 1.92, 0.18], [-0.15, 1.65, 0.19], [-0.23, 1.38, 0.16], [-0.2, 1.1, 0.13], [-0.22, 0.95, 0.1]] },
].flatMap(({ r, path }) => [-1, 1].map((side) => ({ r, curve: new CatmullRomCurve3(path.map(([x, y, z]) => new Vector3(x, y, z * side))) })));

// faces +x, feet at y = 0
function Figure({ limbs }: { limbs: RefObject<(Group | null)[]> }) {
  const limb = (i: number) => (el: Group | null) => { limbs.current[i] = el; };
  return (
    <>
      {[-0.11, 0.11].map((z, i) => (
        <group key={z} ref={limb(i)} position={[0, 0.9, z]}>
          <Pill at={[0, -0.4, 0]} r={0.09} len={0.62} color={TROUSERS} />
          <Ball at={[0.06, -0.83, 0]} r={0.09} color={SHOE} scale={[1.6, 0.7, 1]} />
        </group>
      ))}
      <Pill at={[0, 1.2, 0]} r={0.21} len={0.34} color={BLAZER} />
      {/* open shirt collar and blazer button */}
      <mesh position={[0.214, 1.32, 0]} rotation={[0, Math.PI / 2, -Math.PI / 2]} scale={[1.5, 0.8, 1]}>
        <circleGeometry args={[0.12, 3]} />
        <meshStandardMaterial color={SHIRT} roughness={0.8} />
      </mesh>
      <Ball at={[0.215, 1.06, 0]} r={0.022} color="#4a4a52" />
      {[-0.28, 0.28].map((z, i) => (
        <group key={z} ref={limb(i + 2)} position={[0, 1.42, z]}>
          <Pill at={[0, -0.3, 0]} r={0.07} len={0.5} color={BLAZER} />
          <Ball at={[0, -0.66, 0]} r={0.06} color={SKIN} />
        </group>
      ))}
      <Pill at={[0, 1.57, 0]} r={0.07} len={0.1} color={SKIN} />
      <Ball at={[0.02, 1.82, 0]} r={0.22} color={SKIN} scale={[0.92, 1.12, 0.9]} />
      {/* hair over the top and back of the head, leaving the face open */}
      <mesh position={[0, 1.86, 0]} rotation={[0, 0, 0.75]}>
        <sphereGeometry args={[0.245, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.53]} />
        <meshStandardMaterial color={HAIR} roughness={0.5} side={DoubleSide} />
      </mesh>
      <Pill at={[-0.14, 1.52, 0]} r={0.17} len={0.55} color={HAIR} scale={[0.65, 1, 1.45]} />
      {LOCKS.map((l, i) => (
        <group key={i}>
          <mesh>
            <tubeGeometry args={[l.curve, 40, l.r, 10]} />
            <meshStandardMaterial color={HAIR} roughness={0.5} />
          </mesh>
          <Ball at={l.curve.getPoint(1).toArray()} r={l.r} color={HAIR} />
        </group>
      ))}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Ball at={[0.213, 1.83, 0.075 * s]} r={0.032} color="#f3ece6" scale={[0.5, 0.65, 1.1]} />
          <Ball at={[0.229, 1.83, 0.073 * s]} r={0.018} color="#2a1710" />
          <mesh position={[0.213, 1.885, 0.08 * s]} rotation={[Math.PI / 2 + 0.12 * s, 0, 0]}>
            <capsuleGeometry args={[0.012, 0.07, 4, 8]} />
            <meshStandardMaterial color={HAIR} />
          </mesh>
          <Ball at={[0.02, 1.76, 0.21 * s]} r={0.02} color="#c9c9d1" />
        </group>
      ))}
      <Ball at={[0.228, 1.775, 0]} r={0.028} color={SKIN} scale={[0.9, 1.3, 0.9]} />
      {/* closed smile */}
      <mesh position={[0.224, 1.765, 0]} rotation={[0, Math.PI / 2, Math.PI * 1.2]}>
        {/* z turn puts the arc at the bottom of the circle */}
        <torusGeometry args={[0.055, 0.01, 8, 20, Math.PI * 0.6]} />
        <meshStandardMaterial color={LIP} />
      </mesh>
    </>
  );
}

type Props = { road: RefObject<HTMLElement | null>; chapters: number; newTotal: number; onChapter: (i: number) => void };

function World({ road, chapters, newTotal, onChapter }: Props) {
  const walker = useRef<Group>(null);
  const limbs = useRef<(Group | null)[]>([]);
  const still = useRef({ rot: 0.6, down: true }); // stops the reused tree from spinning
  const at = useRef({ x: 0, step: 0 });

  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useFrame(({ camera, size, clock }, dt) => {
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
    const facing = !moving ? -1.25 : speed < 0 ? -Math.PI + 0.25 : -0.25;
    walker.current.rotation.y += (facing - walker.current.rotation.y) * Math.min(1, dt * 8);
    limbs.current.forEach((g, i) => g && (g.rotation.z = swing * (i === 0 || i === 3 ? 1 : -1)));
    // wave hello during the introduction
    const arm = limbs.current[3];
    if (arm) {
      const hello = !moving && p * (chapters - 1) < 0.5;
      const wave = hello ? -2.5 + (reduced ? 0 : Math.sin(clock.elapsedTime * 7) * 0.3) : 0;
      arm.rotation.x += (wave - arm.rotation.x) * Math.min(1, dt * 8);
    }

    // pull back on narrow screens so about 5.6 units stay in view
    const z = Math.max(9, 5.6 / (0.768 * (size.width / size.height)));
    // on wide screens keep the figure clear of the text column
    camera.position.set(at.current.x + (size.width > size.height ? -0.1 : 1.3), z * 0.23 + 0.3, z);
    camera.lookAt(camera.position.x, z * 0.23, 0);
  });

  const tree = (chapter: number, total = 2138, bare = false) => (
    // Tree draws itself from y = -2.6, so lift it back to the ground
    <group position={[chapter * GAP + 2.6, 2.6 * 0.8, -1.5]} scale={0.8}>
      <Tree total={total} levels={[]} drag={still} animate={false} bare={bare} />
    </group>
  );

  return (
    <>
      {tree(1)}
      {tree(2, 2138, true)}
      {/* the new account, live */}
      {tree(4, newTotal)}
      <mesh position={[2 * GAP, -3, -1]}>
        <boxGeometry args={[7 * GAP, 6, 7]} />
        <meshStandardMaterial color="#6f8f5f" roughness={1} />
      </mesh>
      <group ref={walker} scale={1.15}><Figure limbs={limbs} /></group>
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
