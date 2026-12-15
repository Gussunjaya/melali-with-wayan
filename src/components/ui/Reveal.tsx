"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: prefersReduced ? 0.15 : 0.48,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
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

  if (prefersReduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.2 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(10% 0% 0% 0%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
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
  delay = 0,
}: LineRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={cn("block", className)}>
      {lines.map((line, idx) => (
        <span key={line} className="block overflow-hidden">
          <motion.span
            initial={{ y: prefersReduced ? 0 : "105%", opacity: prefersReduced ? 0 : 1 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: prefersReduced ? 0.2 : 0.65,
              delay: delay + idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn("block", lineClassName)}
          >
            {line}
            {idx < lines.length - 1 ? " " : ""}
          </motion.span>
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
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="relative h-full w-full will-change-transform scale-[1.08]"
      >
        {children}
      </motion.div>
    </div>
  );
}
