"use client";

import { motion } from "framer-motion";

export function HeroOrbPreview() {
  return (
    <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full border"
          style={{ width: "100%", height: "100%", borderColor: "var(--primary)" }}
          initial={{ scale: 0.65, opacity: 0.35 }}
          animate={{ scale: [0.65, 1.25], opacity: [0.3, 0] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: i * 0.9,
            ease: "easeOut",
          }}
        />
      ))}
      <motion.div
        className="relative z-10 h-28 w-28 rounded-full sm:h-32 sm:w-32"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, oklch(0.55 0.1 185), oklch(0.32 0.07 200) 70%)",
          boxShadow: "0 0 50px 8px color-mix(in oklch, var(--primary) 30%, transparent)",
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
