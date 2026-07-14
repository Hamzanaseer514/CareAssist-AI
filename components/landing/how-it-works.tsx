"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mic, Search, CalendarCheck2, type LucideIcon } from "lucide-react";

type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    icon: Mic,
    title: "Talk",
    description: "Tell CareAssist what you need — book, reschedule, cancel, or ask a question.",
  },
  {
    icon: Search,
    title: "AI understands",
    description: "It checks real doctor schedules and clinic details in real time.",
  },
  {
    icon: CalendarCheck2,
    title: "Appointment booked",
    description: "Your visit is confirmed instantly, with all the details in hand.",
  },
];

function StepNode({ step, index }: { step: Step; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.4"],
  });
  const iconScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const glow = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.12 }}
      className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
    >
      <div className="relative mb-4">
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full blur-md"
          style={{
            background:
              "radial-gradient(circle, var(--voice-orb-a), var(--voice-orb-b) 70%)",
            opacity: glow,
          }}
        />
        <motion.div
          style={{ scale: iconScale }}
          className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-primary shadow-sm"
        >
          <step.icon className="h-5 w-5" />
        </motion.div>
      </div>

      <p className="font-display text-sm font-semibold tracking-wide text-primary/70">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h3 className="mt-1 font-display text-xl font-medium text-foreground">
        {step.title}
      </h3>
      <p className="mt-1.5 max-w-[22ch] text-sm leading-relaxed text-muted-foreground">
        {step.description}
      </p>
    </motion.div>
  );
}

export function HowItWorks() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 0.8", "end 0.55"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="how-it-works" className="border-t border-border bg-secondary/40">
      <div className="mx-auto w-full max-w-4xl px-6 py-20 sm:px-10">
        <div className="mb-14 text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-wide text-primary/70">
            How it works
          </p>
          <h2 className="mt-1.5 text-balance font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            Three steps, one conversation.
          </h2>
        </div>

        <div ref={trackRef} className="relative grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-8">
          {/* Connecting thread — desktop only, draws left to right on scroll */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px sm:block"
            style={{ background: "var(--border)" }}
          >
            <motion.div
              className="h-full origin-left"
              style={{
                scaleX: lineScale,
                background:
                  "linear-gradient(90deg, var(--voice-orb-a), var(--voice-orb-b))",
              }}
            />
          </div>

          {STEPS.map((step, i) => (
            <StepNode key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
