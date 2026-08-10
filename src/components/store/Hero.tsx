"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Workflow } from "lucide-react";

// ──────────────────────────────────────────────
// Inline Keyframes
// ──────────────────────────────────────────────

const keyframeStyles = `
@keyframes particleDrift {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  50% { transform: translate(var(--drift-x, 30px), var(--drift-y, -40px)) scale(var(--drift-scale, 1.2)); }
}

@keyframes ambientPulse {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
}

@keyframes meshScroll {
  0% { background-position: 0 0; }
  100% { background-position: 0 100%; }
}

@keyframes meshScrollSlow {
  0% { background-position: 0 0; }
  100% { background-position: 60px 60px; }
}
`;

// ──────────────────────────────────────────────
// Particle Data
// ──────────────────────────────────────────────

const particles = Array.from({ length: 24 }, (_, i) => {
  const colors = [
    "bg-purple-500",
    "bg-purple-400",
    "bg-cyan-400",
    "bg-cyan-500",
    "bg-magenta-400",
    "bg-pink-400",
    "bg-white",
    "bg-violet-400",
  ];
  return {
    id: i,
    color: colors[i % colors.length],
    size: Math.random() * 3 + 1.5,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    duration: Math.random() * 8 + 10,
    delay: Math.random() * 8,
    driftX: `${(Math.random() - 0.5) * 80}px`,
    driftY: `${(Math.random() - 0.5) * 80}px`,
    driftScale: `${(Math.random() * 0.6 + 0.8).toFixed(2)}`,
  };
});

// ──────────────────────────────────────────────
// Animation Variants
// ──────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const statCardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      delay: 0.6 + i * 0.15,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// ──────────────────────────────────────────────
// Animated Counter Hook
// ──────────────────────────────────────────────

function useAnimatedCounter(
  target: number,
  duration: number = 2000,
  startOnMount: boolean = false
) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(startOnMount);

  const start = useCallback(() => {
    setHasStarted(true);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let rafId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease-out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [hasStarted, target, duration]);

  return { count, start };
}

// ──────────────────────────────────────────────
// Stat Card Component
// ──────────────────────────────────────────────

interface StatCardProps {
  value: number;
  suffix?: string;
  label: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  glowColor: string;
  index: number;
  isInView: boolean;
  icon: React.ReactNode;
}

function StatCard({
  value,
  suffix = "",
  label,
  description,
  gradientFrom,
  gradientTo,
  glowColor,
  index,
  isInView,
  icon,
}: StatCardProps) {
  const { count, start } = useAnimatedCounter(value, 2200);

  useEffect(() => {
    if (isInView) start();
  }, [isInView, start]);

  return (
    <motion.div
      custom={index}
      variants={statCardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={"relative group"}
    >
      {/* Glow effect behind the card */}
      <div
        className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-br ${gradientFrom} ${gradientTo} opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-sm`}
      />
      <div
        className={`relative glass rounded-2xl p-5 hover:bg-white/[0.06] transition-all duration-300 overflow-hidden`}
      >
        {/* Corner glow accent */}
        <div
          className={`absolute -top-8 -right-8 w-24 h-24 rounded-full ${glowColor} blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
        />

        <div className="relative flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span
                className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r ${gradientFrom} ${gradientTo} bg-clip-text text-transparent`}
              >
                {count}
                {suffix}
              </span>
            </div>
            <p className="text-white/90 font-semibold text-sm mt-1">{label}</p>
            <p className="text-zinc-500 text-xs mt-0.5">{description}</p>
          </div>
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center opacity-80`}
          >
            {icon}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ──────────────────────────────────────────────
// Hero Component
// ──────────────────────────────────────────────

export default function Hero() {
  const [isInView, setIsInView] = useState(false);

  const handleRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      observer.observe(node);
    }
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: keyframeStyles }} />

      <section
        ref={handleRef}
        className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#050505]"
      >
        {/* ── Tech Mesh Grid Background ── */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            animation: "meshScroll 25s linear infinite",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(6,182,212,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.6) 1px, transparent 1px)",
            backgroundSize: "120px 120px",
            animation: "meshScrollSlow 40s linear infinite",
          }}
        />

        {/* ── Gradient Orbs ── */}
        <div
          className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[150px]"
          style={{ animation: "ambientPulse 8s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-[-20%] right-[-5%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[120px]"
          style={{
            animation: "ambientPulse 10s ease-in-out infinite 2s",
          }}
        />
        <div
          className="absolute top-[30%] right-[20%] w-[300px] h-[300px] rounded-full bg-magenta-500/8 blur-[100px]"
          style={{
            animation: "ambientPulse 12s ease-in-out infinite 4s",
          }}
        />

        {/* ── Animated Particles ── */}
        {particles.map((p) => (
          <div
            key={p.id}
            className={`absolute ${p.color} rounded-full pointer-events-none`}
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: p.left,
              top: p.top,
              ["--drift-x" as string]: p.driftX,
              ["--drift-y" as string]: p.driftY,
              ["--drift-scale" as string]: p.driftScale,
              animation: `particleDrift ${p.duration}s ease-in-out ${p.delay}s infinite`,
              opacity: 0,
            }}
          />
        ))}

        {/* ── Main Content ── */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 lg:py-32">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 items-center"
          >
            {/* ── Left Column (60%) ── */}
            <div className="lg:col-span-3 space-y-7">
              {/* Badge Pill */}
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium text-zinc-300">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  Soluções Digitais
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight"
              >
                <span className="text-white">
                  Automação Inteligente{" "}
                </span>
                <br className="hidden sm:block" />
                <span className="text-gradient-atlas">para o Teu Negócio</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-xl"
              >
                Workflows N8N prontos a usar que automatizam processos
                complexos, eliminam tarefas repetitivas e permitem-te focar
                no que realmente importa — o crescimento do teu negócio.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-3"
              >
                <a
                  href="#workflows"
                  className="group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-semibold text-sm shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] min-h-[44px]"
                >
                  <Workflow className="w-4 h-4" />
                  Explorar Workflows
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl glass text-zinc-300 hover:text-white hover:bg-white/[0.06] font-medium text-sm transition-all duration-300 min-h-[44px]"
                >
                  Saiba Mais
                </a>
              </motion.div>

              {/* Category Badges */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-2"
              >
                {["Automação", "N8N", "Workflows", "SaaS"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/[0.06] text-xs font-medium text-zinc-400 hover:text-zinc-200 hover:border-white/[0.12] transition-colors"
                    >
                      {tag}
                    </span>
                  )
                )}
              </motion.div>

              {/* Stats Row */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-lg">+8</span>
                  <span className="text-zinc-500 text-sm">Workflows</span>
                </div>
                <div className="w-px h-4 bg-white/10 hidden sm:block" />
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-zinc-400 text-sm font-medium">N8N</span>
                </div>
                <div className="w-px h-4 bg-white/10 hidden sm:block" />\n                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <span className="text-zinc-400 text-sm font-medium">
                    Deploy Imediato
                  </span>
                </div>
              </motion.div>
            </div>

            {/* ── Right Column (40%) — Stat Cards ── */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <StatCard
                value={8}
                suffix="+"
                label="Workflows"
                description="Templates prontos a deployar"
                gradientFrom="from-purple-500"
                gradientTo="to-cyan-400"
                glowColor="bg-purple-500"
                index={0}
                isInView={isInView}
                icon={<Workflow className="w-5 h-5 text-white" />}
              />
              <StatCard
                value={5}
                suffix=""
                label="Categorias"
                description="Áreas de negócio cobertas"
                gradientFrom="from-cyan-400"
                gradientTo="to-emerald-400"
                glowColor="bg-cyan-400"
                index={1}
                isInView={isInView}
                icon={<Zap className="w-5 h-5 text-white" />}
              />
              <StatCard
                value={100}
                suffix="%"
                label="Automatizado"
                description="Sem configuração manual"
                gradientFrom="from-pink-500"
                gradientTo="to-amber-400"
                glowColor="bg-pink-500"
                index={2}
                isInView={isInView}
                icon={<Sparkles className="w-5 h-5 text-white" />}
              />
            </div>
          </motion.div>
        </div>

        {/* ── Bottom Gradient Fade ── */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent pointer-events-none" />
      </section>
    </>
  );
}
