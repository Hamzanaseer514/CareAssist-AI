"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

export type OrbState = "listening" | "thinking" | "speaking";

const RING_COUNT = 3;

export function VoiceOrb({ state }: { state: OrbState }) {
  const amplitudeBars = useMemo(
    () => Array.from({ length: 5 }, (_, i) => i),
    []
  );

  return (
    <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
      {/* Ambient pulsing rings — listening state */}
      {state === "listening" &&
        Array.from({ length: RING_COUNT }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              width: "100%",
              height: "100%",
              border: "1px solid var(--voice-orb-a)",
            }}
            initial={{ scale: 0.7, opacity: 0.5 }}
            animate={{ scale: [0.7, 1.35], opacity: [0.45, 0] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              delay: i * 0.7,
              ease: "easeOut",
            }}
          />
        ))}

      {/* Thinking — rotating gradient shimmer ring */}
      {state === "thinking" && (
        <motion.span
          className="absolute h-[85%] w-[85%] rounded-full opacity-70"
          style={{
            background:
              "conic-gradient(from 0deg, var(--voice-orb-a), transparent 40%, var(--voice-orb-b), transparent 80%, var(--voice-orb-a))",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Speaking — amplitude pulses */}
      {state === "speaking" && (
        <div className="absolute flex items-end gap-1.5">
          {amplitudeBars.map((i) => (
            <motion.span
              key={i}
              className="w-1.5 rounded-full"
              style={{
                background:
                  "linear-gradient(180deg, var(--voice-orb-a), var(--voice-orb-b))",
              }}
              animate={{ height: ["14px", "56px", "22px", "48px", "14px"] }}
              transition={{
                duration: 1.1 + i * 0.08,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.09,
              }}
            />
          ))}
        </div>
      )}

      {/* Core orb */}
      <motion.div
        className="relative z-10 h-32 w-32 rounded-full sm:h-36 sm:w-36"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, var(--voice-orb-a), var(--voice-orb-b) 65%)",
          boxShadow:
            "0 0 60px 6px color-mix(in oklch, var(--voice-orb-a) 45%, transparent)",
        }}
        animate={
          state === "thinking"
            ? { scale: [1, 0.9, 1] }
            : state === "speaking"
              ? { scale: [1, 1.06, 0.98, 1.04, 1] }
              : { scale: [1, 1.04, 1] }
        }
        transition={{
          duration: state === "speaking" ? 1.3 : state === "thinking" ? 1.1 : 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
