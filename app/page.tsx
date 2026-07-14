"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Mic, MessageCircleQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroOrbPreview } from "@/components/landing/hero-orb-preview";
import { Navbar } from "@/components/landing/navbar";
import { WhyCareAssist } from "@/components/landing/why-careassist";
import { HowItWorks } from "@/components/landing/how-it-works";
import { ExampleConversation } from "@/components/landing/example-conversation";
import { WhatItCanHelpWith } from "@/components/landing/what-it-can-help-with";
import { FinalCta } from "@/components/landing/final-cta";
import { VoiceAssistantOverlay } from "@/components/voice-assistant/voice-assistant-overlay";
import { clinicInfo } from "@/data/clinicInfo";

export default function Home() {
  const [voiceOpen, setVoiceOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar onOpenVoice={() => setVoiceOpen(true)} />

      <main className="flex flex-1 flex-col">
        <section
          id="overview"
          className="mx-auto flex w-full max-w-3xl flex-1 scroll-mt-24 flex-col items-center px-6 pb-20 pt-10 text-center sm:pt-16"
        >
          <HeroOrbPreview />

          <h1 className="mt-6 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-6xl">
            Your clinic&rsquo;s front desk,
            <br />
            <span className="italic text-primary">reimagined as a voice.</span>
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            CareAssist AI answers, listens, and books — through one natural
            conversation. No forms, no hold music, no clicking through menus.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3">
            <Button
              size="lg"
              onClick={() => setVoiceOpen(true)}
              className="group h-14 rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02]"
            >
              <Mic className="h-5 w-5 transition-transform group-hover:scale-110" />
              Talk to AI Receptionist
            </Button>
            <span className="text-xs text-muted-foreground">
              Book Appointment with AI Voice — try it, no sign-up needed
            </span>
          </div>
        </section>

        <WhyCareAssist />
        <HowItWorks />
        <ExampleConversation />
        <WhatItCanHelpWith />
        <FinalCta onOpenVoice={() => setVoiceOpen(true)} />
      </main>

      <footer id="clinic-info" className="scroll-mt-24 border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:px-10">
          <span>
            {clinicInfo.name} · {clinicInfo.address}
          </span>
          <span className="flex items-center gap-1.5">
            <MessageCircleQuestion className="h-3.5 w-3.5" />
            {clinicInfo.phone}
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {voiceOpen && (
          <VoiceAssistantOverlay key="voice-overlay" onClose={() => setVoiceOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
