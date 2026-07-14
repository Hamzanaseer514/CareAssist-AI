"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { TranscriptLine } from "@/lib/voice-types";
import { ScrollArea } from "@/components/ui/scroll-area";

export function VoiceTranscript({
  lines,
  open,
}: {
  lines: TranscriptLine[];
  open: boolean;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 24, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="pointer-events-none absolute right-0 top-0 z-20 h-full w-full max-w-xs pt-20 sm:max-w-sm"
        >
          <div className="flex h-full flex-col px-6 sm:px-8">
            <h2
              className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "var(--voice-text-muted)" }}
            >
              Transcript
            </h2>
            <ScrollArea className="pointer-events-auto flex-1">
              <div className="flex flex-col gap-4 pr-3">
                {lines.map((line) => (
                  <div key={line.id} className="text-sm leading-snug">
                    <p
                      className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.15em]"
                      style={{
                        color:
                          line.speaker === "ai"
                            ? "var(--voice-orb-b)"
                            : "var(--voice-text-muted)",
                      }}
                    >
                      {line.speaker === "ai" ? "CareAssist" : "You"}
                    </p>
                    <p style={{ color: "var(--voice-text)" }}>{line.text}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
