"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";

export function MicButton({
  onClick,
  disabled,
  label,
}: {
  onClick: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      initial={{ opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={disabled ? undefined : { scale: 1.03 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex items-center gap-2.5 rounded-full border px-6 py-3 text-sm font-semibold backdrop-blur-md transition-colors disabled:opacity-40"
      style={{
        background:
          "linear-gradient(135deg, var(--voice-orb-a), var(--voice-orb-b))",
        borderColor: "var(--voice-chip-border)",
        color: "white",
      }}
    >
      <Mic className="h-4 w-4" />
      {label}
    </motion.button>
  );
}
