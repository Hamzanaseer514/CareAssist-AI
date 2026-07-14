"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCta({ onOpenVoice }: { onOpenVoice: () => void }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 30%, var(--voice-bg-start), var(--voice-bg-end) 75%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-24 text-center sm:px-10">
        <motion.span
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 flex h-14 w-14 items-center justify-center rounded-full"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, var(--voice-orb-a), var(--voice-orb-b) 70%)",
            boxShadow: "0 0 50px 8px color-mix(in oklch, var(--voice-orb-a) 35%, transparent)",
          }}
        >
          <Mic className="h-6 w-6 text-white" />
        </motion.span>

        <h2
          className="text-balance font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
          style={{ color: "var(--voice-text)" }}
        >
          Ready to hear it for yourself?
        </h2>
        <p
          className="mt-3 max-w-md text-pretty text-base leading-relaxed"
          style={{ color: "var(--voice-text-muted)" }}
        >
          No forms, no sign-up — just talk to CareAssist AI the way a patient would.
        </p>

        <Button
          size="lg"
          onClick={onOpenVoice}
          className="group mt-8 h-14 rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02]"
        >
          <Mic className="h-5 w-5 transition-transform group-hover:scale-110" />
          Talk to AI Receptionist
        </Button>
      </div>
    </section>
  );
}
