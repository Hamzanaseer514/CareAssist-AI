"use client";

import { motion } from "framer-motion";
import { Zap, MessagesSquare, ShieldCheck, Clock4, type LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: "Instant, not scheduled",
    description: "No hold queue, no callback later — CareAssist answers and books the moment you ask.",
  },
  {
    icon: MessagesSquare,
    title: "Actually conversational",
    description: "Speak the way you would to a real receptionist. No menus, no rigid phrasing required.",
  },
  {
    icon: Clock4,
    title: "Always on shift",
    description: "Nights, weekends, lunch rushes — CareAssist never puts a patient on hold.",
  },
  {
    icon: ShieldCheck,
    title: "Grounded in real data",
    description: "Every answer checks real doctor schedules and clinic details, not a guess.",
  },
];

export function WhyCareAssist() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:px-10">
        <div className="mb-12 text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-wide text-primary/70">
            Why CareAssist AI
          </p>
          <h2 className="mt-1.5 text-balance font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            A front desk that never puts you on hold.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className="mb-4 flex h-10 w-10 items-center justify-center rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 32% 28%, oklch(0.55 0.1 185), oklch(0.32 0.07 200) 70%)",
                }}
              >
                <feature.icon className="h-4.5 w-4.5 text-white" />
              </div>
              <h3 className="font-display text-base font-medium text-foreground">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
