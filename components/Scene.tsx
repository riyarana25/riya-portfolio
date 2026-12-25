"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/* One fixed 3D scene behind the whole page. Each section has a pose (position, scale, colour);
   as you scroll, the object glides between the poses of the sections it passes. */
type Pose = { x: number; y: number; z: number; s: number; color: string; spin: number };
const POSES: Record<string, Pose> = {
  top: { x: 3.4, y: 0.1, z: -0.5, s: 0.95, color: "#f6f6f6", spin: 0.25 },
  about: { x: 0, y: 0, z: -8, s: 0.02, color: "#ff6a1f", spin: 0.3 },
  experience: { x: -3.5, y: -1.45, z: -0.5, s: 0.5, color: "#ffb347", spin: 0.5 },
  projects: { x: 3.9, y: 2.6, z: -1, s: 0.42, color: "#ff6a1f", spin: 1.2 },
  skills: { x: 0, y: 0, z: -6, s: 0.02, color: "#ff6a1f", spin: 0.3 },
  achievements: { x: 4.3, y: 2.3, z: -1, s: 0.5, color: "#ff4d2e", spin: 0.7 },
  contact: { x: 4.3, y: 2.5, z: -1.5, s: 0.55, color: "#ff6a1f", spin: 0.4 },
};
const ORDER = Object.keys(POSES);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function Rig() {
  const group = useRef<THREE.Group>(null!);
  const core = useRef<THREE.Mesh>(null!);
  const shell = useRef<THREE.Mesh>(null!);
  const ring = useRef<THREE.Mesh>(null!);
  const orbit = useRef<THREE.Group>(null!);
  const mat = useRef<any>(null!);
  const wire = useRef<THREE.MeshBasicMaterial>(null!);
  const tops = useRef<number[]>([]);
  const cur = useRef<Pose & { c: THREE.Color }>({ ...POSES.top, c: new THREE.Color(POSES.top.color) });
  const mouse = useRef({ x: 0, y: 0 });
  const reduce = useRef(false);
  const c1 = useMemo(() => new THREE.Color(), []);
  const c2 = useMemo(() => new THREE.Color(), []);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      tops.current = ORDER.map((id) => {
        if (id === "top") return 0;
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      });
    };
    measure();
    const t = setInterval(measure, 1200);
    const mv = (e: PointerEvent) => { mouse.current.x = (e.clientX / innerWidth - 0.5) * 2; mouse.current.y = (e.clientY / innerHeight - 0.5) * 2; };
    addEventListener("resize", measure); addEventListener("pointermove", mv);
    return () => { clearInterval(t); removeEventListener("resize", measure); removeEventListener("pointermove", mv); };
  }, []);

  useFrame((state, dt) => {
    const y = window.scrollY + innerHeight * 0.45;
    const tp = tops.current;
    let i = 0;
    for (let k = 0; k < tp.length; k++) if (tp[k] <= y) i = k;
    const j = Math.min(i + 1, tp.length - 1);
    const span = Math.max(1, (tp[j] === Infinity ? tp[i] + 1 : tp[j]) - tp[i]);
    let t = i === j ? 0 : Math.min(1, Math.max(0, (y - tp[i]) / span));
    t = Math.min(1, Math.max(0, (t - 0.45) / 0.55)); // hold the pose while its section is on screen
    t = t * t * (3 - 2 * t);
    const a = POSES[ORDER[i]], b = POSES[ORDER[j]];
    const small = innerWidth < 860;
    const mobileX = small ? 0.25 : 1;
    const target: Pose = {
      x: lerp(a.x, b.x, t) * mobileX, y: lerp(a.y, b.y, t) + (small ? 1.2 : 0), z: lerp(a.z, b.z, t) - (small ? 2 : 0),
      s: lerp(a.s, b.s, t) * (small ? 0.8 : 1), color: a.color, spin: lerp(a.spin, b.spin, t),
    };
    c1.set(a.color); c2.set(b.color); const col = c1.lerp(c2, t);
    const k = 1 - Math.pow(0.0015, dt);
    const c = cur.current;
    c.x = lerp(c.x, target.x, k); c.y = lerp(c.y, target.y, k); c.z = lerp(c.z, target.z, k); c.s = lerp(c.s, target.s, k); c.spin = lerp(c.spin, target.spin, k);
    c.c.lerp(col, k);
    const el = state.clock.elapsedTime;
    const m = reduce.current ? 0 : 1;
    group.current.position.set(c.x + mouse.current.x * 0.35 * m, c.y - mouse.current.y * 0.25 * m, c.z);
    group.current.scale.setScalar(c.s);
    group.current.visible = c.s > 0.07;
    group.current.rotation.y = window.scrollY * 0.0016 + el * 0.15 * c.spin * m;
    group.current.rotation.x = Math.sin(window.scrollY * 0.001) * 0.4;
    core.current.rotation.y = el * 0.2 * m;
    shell.current.rotation.set(el * 0.12 * m, -el * 0.18 * m, 0);
    ring.current.rotation.set(Math.PI / 2.4 + Math.sin(el * 0.4) * 0.2 * m, 0, el * 0.5 * c.spin * m);
    orbit.current.rotation.y = el * 0.5 * m;
    mat.current.color.copy(c.c);
    wire.current.color.copy(c.c);
  });

  return (
    <group ref={group}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.1, 16]} />
        <MeshDistortMaterial ref={mat} distort={0.38} speed={1.6} roughness={0.2} metalness={0.7} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial ref={wire} wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[2.5, 0.012, 8, 160]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
      </mesh>
      <group ref={orbit}>
        {[0, 1, 2, 3].map((n) => (
          <mesh key={n} position={[Math.cos((n / 4) * Math.PI * 2) * 2.5, Math.sin(n * 1.7) * 0.9, Math.sin((n / 4) * Math.PI * 2) * 2.5]}>
            <octahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#ffffff" emissive="#ff6a1f" emissiveIntensity={0.9} />
          </mesh>
        ))}
      </group>
      <Sparkles count={70} scale={[7, 5, 5]} size={2.2} speed={0.35} color="#ffd9b8" opacity={0.7} />
    </group>
  );
}

export default function Scene() {
  return (
    <div id="stage" aria-hidden="true">
      <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <ambientLight intensity={0.55} />
        <pointLight position={[5, 4, 5]} intensity={90} color="#ff6a1f" />
        <pointLight position={[-6, -3, 4]} intensity={70} color="#ffb347" />
        <pointLight position={[0, 5, -3]} intensity={40} color="#ff4d2e" />
        <Rig />
      </Canvas>
    </div>
  );
}
