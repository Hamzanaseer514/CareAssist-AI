"use client";

import { motion } from "framer-motion";
import {
  CalendarPlus,
  CalendarClock,
  CalendarX2,
  Stethoscope,
  CircleDollarSign,
  type LucideIcon,
} from "lucide-react";

type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const CAPABILITIES: Capability[] = [
  {
    icon: CalendarPlus,
    title: "Book an appointment",
    description: "Pick a department, a doctor, and a time — confirmed in one conversation.",
  },
  {
    icon: CalendarClock,
    title: "Reschedule a visit",
    description: "Move an existing appointment to a new time without calling back.",
  },
  {
    icon: CalendarX2,
    title: "Cancel a visit",
    description: "Free up your slot in seconds, no forms or hold music required.",
  },
  {
    icon: Stethoscope,
    title: "Check doctor availability",
    description: "Ask who's free and when, by department or by name.",
  },
  {
    icon: CircleDollarSign,
    title: "Ask fees & clinic info",
    description: "Consultation fees, clinic hours, insurance, parking — just ask.",
  },
];

export function WhatItCanHelpWith() {
  return (
    <section className="border-t border-border bg-secondary/40">
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:px-10">
        <div className="mb-12 text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-wide text-primary/70">
            What CareAssist can help with
          </p>
          <h2 className="mt-1.5 text-balance font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
            One voice, five everyday requests.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <cap.icon className="h-4.5 w-4.5" />
              </div>
              <div>
                <h3 className="font-display text-base font-medium text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
