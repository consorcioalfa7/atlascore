"use client";

import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";

interface SplashLoaderProps {
  onComplete: () => void;
}

/* ------------------------------------------------------------------ */
/*  Variants                                                          */
/* ------------------------------------------------------------------ */

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 1.05,
    transition: { duration: 0.5, ease: "easeIn" },
  },
};

const letterAVariants = {
  hidden: { x: -60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: -30,
    opacity: 0,
    transition: { duration: 0.35, ease: "easeIn" },
  },
};

const letterCVariants = {
  hidden: { x: 60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    y: 30,
    opacity: 0,
    transition: { duration: 0.35, ease: "easeIn" },
  },
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.9, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

const orbPurpleVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 0.5,
    transition: { duration: 1.2, ease: "easeOut" },
  },
  exit: {
    scale: 1.4,
    opacity: 0,
    transition: { duration: 0.5, ease: "easeIn" },
  },
};

const orbCyanVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 0.4,
    transition: { duration: 1.2, delay: 0.15, ease: "easeOut" },
  },
  exit: {
    scale: 1.4,
    opacity: 0,
    transition: { duration: 0.5, ease: "easeIn" },
  },
};

const barVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 3.2, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

/* ------------------------------------------------------------------ */
/*  Particle helpers                                                  */
/* ------------------------------------------------------------------ */

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  distance: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 2 + 2,
    delay: Math.random() * 1.5,
    distance: Math.random() * 40 + 20,
  }));
}

const particleVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (p: Particle) => ({
    opacity: [0, 0.8, 0.4, 0],
    scale: [0, 1, 0.6, 0],
    x: [0, (Math.random() - 0.5) * p.distance, (Math.random() - 0.5) * p.distance * 0.5],
    y: [0, (Math.random() - 0.5) * p.distance, (Math.random() - 0.5) * p.distance * 0.5],
    transition: {
      duration: p.duration,
      delay: p.delay,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
  exit: { opacity: 0, scale: 0, transition: { duration: 0.3 } },
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function SplashLoader({ onComplete }: SplashLoaderProps) {
  const particles = useMemo(() => generateParticles(24), []);

  useEffect(() => {
    const timer = setTimeout(onComplete, 4000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black select-none"
      variants={overlayVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.5) 0%, rgba(168,85,247,0) 70%)",
        }}
        variants={orbPurpleVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.4) 0%, rgba(34,211,238,0) 70%)",
        }}
        variants={orbCyanVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background:
                p.id % 2 === 0
                  ? "rgba(168,85,247,0.6)"
                  : "rgba(34,211,238,0.6)",
            }}
            custom={p}
            variants={particleVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          />
        ))}
      </div>

      {/* Logo: AC */}
      <div className="relative z-10 flex items-center gap-2">
        <motion.span
          className="text-7xl sm:text-8xl font-bold tracking-tighter bg-gradient-to-br from-purple-400 to-purple-600 bg-clip-text text-transparent"
          variants={letterAVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          A
        </motion.span>
        <motion.span
          className="text-7xl sm:text-8xl font-bold tracking-tighter bg-gradient-to-br from-cyan-400 to-cyan-600 bg-clip-text text-transparent"
          variants={letterCVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          C
        </motion.span>
      </div>

      {/* Subtitle */}
      <motion.span
        className="relative z-10 mt-3 text-lg sm:text-xl tracking-[0.35em] uppercase text-white/50 font-light"
        variants={subtitleVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        .core
      </motion.span>

      {/* Progress bar */}
      <div className="relative z-10 mt-12 w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full origin-left"
          style={{
            background:
              "linear-gradient(90deg, rgba(168,85,247,0.8), rgba(34,211,238,0.8))",
          }}
          variants={barVariants}
          initial="hidden"
          animate="visible"
        />
      </div>
    </motion.div>
  );
}
