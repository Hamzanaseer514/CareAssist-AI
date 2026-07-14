"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mic } from "lucide-react";

type Line = {
  speaker: "ai" | "patient";
  text: string;
};

const CONVERSATION: Line[] = [
  { speaker: "ai", text: "Hello! Welcome to ABC Clinic. How can I help you today?" },
  { speaker: "patient", text: "I'd like to book an appointment with a dermatologist tomorrow." },
  { speaker: "ai", text: "Certainly. Let me check the available doctors." },
  { speaker: "ai", text: "Dr. Sarah is available tomorrow at 11:00 AM and 2:00 PM. Which time would you prefer?" },
  { speaker: "patient", text: "2 PM." },
  {
    speaker: "ai",
    text: "Perfect. Your appointment has been booked successfully with Dr. Sarah tomorrow at 2:00 PM.",
  },
];

function ConversationLine({ line, index }: { line: Line; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px -15% 0px" });
  const isAi = line.speaker === "ai";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      className={`flex ${isAi ? "justify-start" : "justify-end"}`}
    >
      <div className={`max-w-[80%] ${isAi ? "text-left" : "text-right"}`}>
        <p
          className="mb-1 text-[11px] font-semibold uppercase tracking-[0.15em]"
          style={{ color: isAi ? "var(--voice-orb-b)" : "var(--voice-text-muted)" }}
        >
          {isAi ? "CareAssist" : "You"}
        </p>
        <p
          className="text-sm leading-snug sm:text-base"
          style={{ color: "var(--voice-text)" }}
        >
          {line.text}
        </p>
      </div>
    </motion.div>
  );
}

export function ExampleConversation() {
  return (
    <section id="example-conversation" className="border-t border-border">
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:px-10">
        <div className="mb-10 text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-wide text-primary/70">
            Example voice conversation
          </p>
          <h2 className="mt-1.5 text-balance font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            This is what a real booking sounds like.
          </h2>
        </div>

        <div
          className="relative overflow-hidden rounded-3xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, var(--voice-bg-start), var(--voice-bg-end) 75%)",
          }}
        >
          <div className="flex items-center gap-2.5 border-b px-6 py-4 sm:px-8" style={{ borderColor: "var(--voice-chip-border)" }}>
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 32% 28%, var(--voice-orb-a), var(--voice-orb-b) 70%)",
              }}
              aria-hidden
            >
              <Mic className="h-3 w-3 text-white" strokeWidth={2.5} />
            </span>
            <span
              className="text-sm font-medium tracking-wide"
              style={{ color: "var(--voice-text-muted)" }}
            >
              CareAssist AI
            </span>
          </div>

          <div className="flex flex-col gap-5 px-6 py-8 sm:px-8 sm:py-10">
            {CONVERSATION.map((line, i) => (
              <ConversationLine key={i} line={line} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
