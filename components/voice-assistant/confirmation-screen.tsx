"use client";

import { motion } from "framer-motion";
import { Check, CalendarPlus, MapPin } from "lucide-react";
import { clinicInfo } from "@/data/clinicInfo";

export type BookingSummary = {
  doctorName: string;
  departmentName: string;
  day: "today" | "tomorrow";
  time: string;
  fee: number;
  wasReschedule: boolean;
};

function initialsFor(name: string) {
  return name
    .replace("Dr. ", "")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ConfirmationScreen({
  booking,
  onDone,
}: {
  booking: BookingSummary;
  onDone: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full w-full items-center justify-center px-6"
    >
      <div
        className="w-full max-w-md rounded-3xl border p-8 text-center shadow-2xl backdrop-blur-xl"
        style={{
          background: "color-mix(in oklch, var(--voice-bg-end) 70%, white 4%)",
          borderColor: "var(--voice-chip-border)",
        }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 }}
          className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full"
          style={{
            background:
              "linear-gradient(135deg, var(--voice-orb-a), var(--voice-orb-b))",
          }}
        >
          <Check className="h-8 w-8 text-white" strokeWidth={3} />
        </motion.div>

        <h1
          className="font-display text-xl font-medium"
          style={{ color: "var(--voice-text)" }}
        >
          {booking.wasReschedule ? "Appointment Rescheduled" : "Appointment Confirmed"}
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--voice-text-muted)" }}>
          You&rsquo;re all set — here are the details
        </p>

        <div
          className="mt-6 flex items-center gap-4 rounded-2xl border p-4 text-left"
          style={{
            background: "var(--voice-chip-bg)",
            borderColor: "var(--voice-chip-border)",
          }}
        >
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold"
            style={{
              background:
                "linear-gradient(135deg, var(--voice-orb-a), var(--voice-orb-b))",
              color: "white",
            }}
          >
            {initialsFor(booking.doctorName)}
          </div>
          <div>
            <p className="font-medium" style={{ color: "var(--voice-text)" }}>
              {booking.doctorName}
            </p>
            <p className="text-sm" style={{ color: "var(--voice-text-muted)" }}>
              {booking.departmentName}
            </p>
          </div>
        </div>

        <dl className="mt-5 space-y-2.5 text-left text-sm">
          <div className="flex items-center justify-between">
            <dt style={{ color: "var(--voice-text-muted)" }}>Date &amp; time</dt>
            <dd className="font-medium" style={{ color: "var(--voice-text)" }}>
              {booking.day === "today" ? "Today" : "Tomorrow"}, {booking.time}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt style={{ color: "var(--voice-text-muted)" }}>Consultation fee</dt>
            <dd className="font-medium" style={{ color: "var(--voice-text)" }}>
              ${booking.fee}
            </dd>
          </div>
          <div className="flex items-start justify-between gap-4">
            <dt className="flex items-center gap-1.5 shrink-0" style={{ color: "var(--voice-text-muted)" }}>
              <MapPin className="h-3.5 w-3.5" /> Clinic
            </dt>
            <dd className="text-right font-medium" style={{ color: "var(--voice-text)" }}>
              {clinicInfo.name}, {clinicInfo.address}
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-col gap-2.5">
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors hover:brightness-125"
            style={{
              borderColor: "var(--voice-chip-border)",
              color: "var(--voice-text)",
            }}
          >
            <CalendarPlus className="h-4 w-4" />
            Add to calendar
          </button>
          <button
            type="button"
            onClick={onDone}
            className="rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{
              background:
                "linear-gradient(135deg, var(--voice-orb-a), var(--voice-orb-b))",
            }}
          >
            Done
          </button>
        </div>
      </div>
    </motion.div>
  );
}
