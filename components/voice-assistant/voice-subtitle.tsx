"use client";

import { AnimatePresence, motion } from "framer-motion";

export function VoiceSubtitle({
  aiLine,
  aiLineKey,
  patientLine,
}: {
  aiLine: string;
  /** Stable id for the current AI turn — changing this (not aiLine's text) triggers the enter/exit transition, so streamed text updates in place without flicker. */
  aiLineKey: string;
  patientLine?: string;
}) {
  return (
    <div className="flex min-h-[7.5rem] w-full max-w-xl flex-col items-center gap-3 px-6 text-center">
      <AnimatePresence mode="wait">
        {patientLine && (
          <motion.p
            key={patientLine}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="text-sm font-medium tracking-wide"
            style={{ color: "var(--voice-text-muted)" }}
          >
            &ldquo;{patientLine}&rdquo;
          </motion.p>
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.p
          key={aiLineKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-balance font-display text-xl font-medium leading-snug sm:text-2xl"
          style={{ color: "var(--voice-text)" }}
        >
          {aiLine}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
