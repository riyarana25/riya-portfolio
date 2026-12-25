"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";

/* 3D tilt toward the pointer, with a moving light sheen. */
export default function Tilt({ children, className = "", max = 9, as = "div", href }: { children: ReactNode; className?: string; max?: number; as?: "div" | "a"; href?: string }) {
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 200, damping: 20 }), sy = useSpring(py, { stiffness: 200, damping: 20 });
  const rx = useTransform(sy, [0, 1], [max, -max]), ry = useTransform(sx, [0, 1], [-max, max]);
  const sheen = useTransform([sx, sy], ([x, y]) => `radial-gradient(500px circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgba(255,140,70,.16), transparent 45%)`);
  const move = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width); py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };
  const Comp: any = as === "a" ? motion.a : motion.div;
  return (
    <Comp className={className} href={href} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: "preserve-3d" }} onPointerMove={move} onPointerLeave={leave}>
      <motion.div aria-hidden style={{ background: sheen, position: "absolute", inset: 0, borderRadius: "inherit", pointerEvents: "none" }} />
      {children}
    </Comp>
  );
}
