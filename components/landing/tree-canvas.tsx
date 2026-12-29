"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { growthOf } from "@/lib/tree-growth";

type Props = { total: number; levels: number[] };

function mulberry32(a: number) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LEAF_COLORS = ["#2d6a4f", "#0e8a3c", "#26a641", "#39d353", "#ff7a59"]; // index = contribution level (4 = blossom)

function buildTree(total: number, levels: number[]) {
  const rand = mulberry32(2026);
  const g = growthOf(total);
  const maxDepth = 3 + Math.round(g * 4); // 3..7
  const segs: { a: THREE.Vector3; b: THREE.Vector3; r: number; order: number }[] = [];
  const anchors: THREE.Vector3[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  const grow = (pos: THREE.Vector3, dir: THREE.Vector3, len: number, rad: number, depth: number) => {
    const end = pos.clone().addScaledVector(dir, len);
    segs.push({ a: pos, b: end, r: rad, order: maxDepth - depth });
    if (depth <= 2) anchors.push(pos.clone().lerp(end, 0.6));
    if (depth === 0) { anchors.push(end); return; }
    const n = depth >= maxDepth - 1 ? 3 : 2;
    const az0 = rand() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const az = az0 + (i / n) * Math.PI * 2 + (rand() - 0.5) * 0.7;
      const tilt = 0.45 + rand() * 0.4;
      const axis = new THREE.Vector3(Math.cos(az), 0, Math.sin(az)).cross(dir).normalize();
      if (!isFinite(axis.x)) axis.set(1, 0, 0);
      const child = dir.clone().applyAxisAngle(axis, -tilt).addScaledVector(up, 0.25).normalize();
      grow(end, child, len * (0.74 + rand() * 0.08), rad * 0.66, depth - 1);
    }
  };
  grow(new THREE.Vector3(0, 0, 0), up.clone(), 0.75 + g * 0.55, 0.07 + g * 0.1, maxDepth);
  segs.sort((x, y) => x.order - y.order);

  // floor of 260 so a young account still reads as a tree
  const leafCount = Math.min(1600, 260 + Math.round(total / 2));
  const active = levels.filter((l) => l > 0);
  const pool = active.length ? active : [1, 2, 3];
  const spread = 0.35 + g * 0.35;
  const leaves = Array.from({ length: leafCount }, (_, i) => {
    const a = anchors[i % anchors.length];
    const p = new THREE.Vector3((rand() - 0.5) * 2, (rand() - 0.5) * 1.6, (rand() - 0.5) * 2).multiplyScalar(spread).add(a);
    const level = pool[Math.floor(rand() * pool.length)];
    return { p, s: 0.07 + rand() * 0.06 + g * 0.01, color: new THREE.Color(LEAF_COLORS[level]), rot: rand() * 6 };
  });
  let radius = 0.5, top = 0.5;
  for (const l of leaves) { radius = Math.max(radius, Math.hypot(l.p.x, l.p.z) + l.s); top = Math.max(top, l.p.y + l.s); }
  for (const sg of segs) { radius = Math.max(radius, Math.hypot(sg.b.x, sg.b.z)); top = Math.max(top, sg.b.y); }
  // scale so the whole tree always fits the frame, however much it has grown
  const fit = Math.min(1.5, 2.2 / radius, 4.2 / top);
  return { segs, leaves, fit };
}

export function Tree({ total, levels, drag, animate, bare }: Props & { bare?: boolean; drag: React.MutableRefObject<{ rot: number; down: boolean }>; animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const branches = useRef<THREE.InstancedMesh>(null);
  const leafMesh = useRef<THREE.InstancedMesh>(null);
  const t = useRef(animate ? 0 : 1);
  const tree = useMemo(() => buildTree(total, levels), [total, levels]);

  useEffect(() => {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    tree.segs.forEach((seg, i) => {
      const d = seg.b.clone().sub(seg.a);
      const len = d.length();
      q.setFromUnitVectors(up, d.normalize());
      p.copy(seg.a).add(seg.b).multiplyScalar(0.5);
      s.set(seg.r, len, seg.r);
      branches.current!.setMatrixAt(i, m.compose(p, q, s));
    });
    branches.current!.instanceMatrix.needsUpdate = true;
    const e = new THREE.Euler();
    tree.leaves.forEach((l, i) => {
      q.setFromEuler(e.set(l.rot, l.rot * 1.7, l.rot * 0.6));
      leafMesh.current!.setMatrixAt(i, m.compose(l.p, q, s.setScalar(l.s)));
      leafMesh.current!.setColorAt(i, l.color);
    });
    leafMesh.current!.instanceMatrix.needsUpdate = true;
    if (leafMesh.current!.instanceColor) leafMesh.current!.instanceColor.needsUpdate = true;
    t.current = animate ? 0 : 1;
  }, [tree, animate]);

  useFrame((_, dt) => {
    t.current = Math.min(1, t.current + dt / 3.5);
    const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    if (branches.current) branches.current.count = Math.ceil(tree.segs.length * ease(t.current / 0.6));
    if (leafMesh.current) leafMesh.current.count = Math.floor(tree.leaves.length * ease((t.current - 0.45) / 0.55));
    if (group.current) {
      if (!drag.current.down) drag.current.rot += dt * 0.18;
      group.current.rotation.y = drag.current.rot;
    }
  });

  return (
    <group ref={group} position={[0, -2.6, 0]} scale={tree.fit}>
      <instancedMesh frustumCulled={false} ref={branches} args={[undefined, undefined, tree.segs.length]}>
        <cylinderGeometry args={[0.72, 1, 1, 6]} />
        <meshStandardMaterial color="#6b4f3a" roughness={0.95} />
      </instancedMesh>
      <instancedMesh frustumCulled={false} visible={!bare} ref={leafMesh} args={[undefined, undefined, tree.leaves.length]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial roughness={0.7} flatShading />
      </instancedMesh>
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 48]} />
        <meshStandardMaterial color="#2d6a4f" transparent opacity={0.16} roughness={1} />
      </mesh>
    </group>
  );
}

export default function TreeCanvas({ total, levels }: Props) {
  const drag = useRef({ rot: 0.6, down: false });
  const animate = typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div
      className="w-full h-full touch-pan-y cursor-grab active:cursor-grabbing"
      onPointerDown={() => (drag.current.down = true)}
      onPointerUp={() => (drag.current.down = false)}
      onPointerLeave={() => (drag.current.down = false)}
      onPointerMove={(e) => { if (drag.current.down) drag.current.rot += e.movementX * 0.012; }}
    >
      <Canvas camera={{ position: [0, 0.8, 16], fov: 52 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.9} />
        <hemisphereLight args={["#fff2e6", "#3a4a3a", 0.7]} />
        <directionalLight position={[4, 7, 5]} intensity={2} />
        <Tree total={total} levels={levels} drag={drag} animate={animate} />
      </Canvas>
    </div>
  );
}
