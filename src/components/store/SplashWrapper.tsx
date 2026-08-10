"use client";

import { useSyncExternalStore, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashLoader from "./SplashLoader";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
}

type SplashPhase = "idle" | "splash" | "content";

let currentPhase: SplashPhase = "idle";
const listeners = new Set<() => void>();

function getPhaseSnapshot(): SplashPhase {
  if (typeof window === "undefined") return "idle";
  if (currentPhase === "idle") {
    currentPhase = sessionStorage.getItem("atlascore-splash-shown")
      ? "content"
      : "splash";
  }
  return currentPhase;
}

function getPhaseServerSnapshot(): SplashPhase {
  return "idle";
}

function subscribeToPhase(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function setPhase(phase: SplashPhase) {
  currentPhase = phase;
  listeners.forEach((fn) => fn());
}

export default function SplashWrapper({ children }: { children: ReactNode }) {
  const mounted = useIsMounted();
  const phase = useSyncExternalStore(
    subscribeToPhase,
    getPhaseSnapshot,
    getPhaseServerSnapshot
  );

  const handleSplashComplete = useCallback(() => {
    sessionStorage.setItem("atlascore-splash-shown", "true");
    setPhase("content");
  }, []);

  if (!mounted || phase === "idle") {
    return null;
  }

  return (
    <>
      <AnimatePresence>
        {phase === "splash" && (
          <SplashLoader onComplete={handleSplashComplete} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {phase === "content" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
