"use client";

import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

function useHasMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);
  return mounted;
}

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      initial={false}
      whileInView={prefersReduced ? undefined : { y: [10, 0] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.42,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("reveal-motion", className)}
    >
      {children}
    </m.div>
  );
}

export interface ClipRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ClipReveal({
  children,
  delay = 0,
  className,
}: ClipRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <m.div
      initial={false}
      whileInView={prefersReduced ? undefined : { scale: [0.985, 1] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn("clip-reveal-motion", className)}
    >
      {children}
    </m.div>
  );
}

export interface LineRevealProps {
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}

export function LineReveal({
  lines,
  className,
  lineClassName,
}: LineRevealProps) {
  return (
    <span className={cn("block", className)}>
      {lines.map((line, idx) => (
        <span key={line} className={cn("block", lineClassName)}>
          {line}
          {idx < lines.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

export interface ParallaxImageProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxImage({
  children,
  className,
  offset = 36,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useHasMounted();
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const enableParallax = mounted && !prefersReduced;

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <m.div
        style={enableParallax ? { y } : undefined}
        className="parallax-media relative h-full w-full will-change-transform scale-[1.08]"
      >
        {children}
      </m.div>
    </div>
  );
}
