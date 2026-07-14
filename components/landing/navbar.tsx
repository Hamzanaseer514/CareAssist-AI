"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clinicInfo } from "@/data/clinicInfo";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Clinic info", href: "#clinic-info" },
];

export function Navbar({ onOpenVoice }: { onOpenVoice: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 w-full"
    >
      <div
        className="transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300"
        style={{
          backgroundColor: scrolled
            ? "color-mix(in oklch, var(--background) 82%, transparent)"
            : "transparent",
          borderBottom: scrolled
            ? "1px solid var(--border)"
            : "1px solid transparent",
          backdropFilter: scrolled ? "blur(14px)" : "none",
          boxShadow: scrolled ? "0 1px 0 0 rgba(0,0,0,0.02)" : "none",
        }}
      >
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <a href="#overview" className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 32% 28%, oklch(0.55 0.1 185), oklch(0.32 0.07 200) 70%)",
              }}
              aria-hidden
            >
              <Mic className="h-3.5 w-3.5 text-white" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              {clinicInfo.name}
            </span>
            <span className="hidden rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground sm:inline-block">
              Powered by CareAssist AI
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>

          <Button
            onClick={onOpenVoice}
            className="h-9 rounded-full px-4 text-sm font-semibold"
          >
            <Mic className="h-3.5 w-3.5" />
            Talk to AI
          </Button>
        </nav>
      </div>
    </motion.header>
  );
}
