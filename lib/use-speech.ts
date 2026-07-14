"use client";

import { useCallback, useRef, useState } from "react";

type SpeechRecognitionConstructor = new () => SpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  return (
    (window as unknown as { SpeechRecognition?: SpeechRecognitionConstructor })
      .SpeechRecognition ??
    (window as unknown as { webkitSpeechRecognition?: SpeechRecognitionConstructor })
      .webkitSpeechRecognition ??
    null
  );
}

export type SpeechSupport = {
  recognitionSupported: boolean;
  synthesisSupported: boolean;
};

export function useSpeechSupport(): SpeechSupport {
  // Feature support can't change at runtime, and this must stay false during
  // SSR — a lazy initializer (evaluated once, client-side on first render)
  // avoids both a hydration mismatch and a setState-in-effect render.
  const [support] = useState<SpeechSupport>(() => ({
    recognitionSupported: getSpeechRecognitionCtor() !== null,
    synthesisSupported: typeof window !== "undefined" && "speechSynthesis" in window,
  }));

  return support;
}

/** Wraps the browser SpeechRecognition API for a single-utterance "listen and return text" flow. */
export function useSpeechRecognition() {
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const listenOnce = useCallback((): Promise<string> => {
    return new Promise((resolve, reject) => {
      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        reject(new Error("Speech recognition is not supported in this browser."));
        return;
      }

      const recognition = new Ctor();
      recognitionRef.current = recognition;
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0]?.[0]?.transcript ?? "";
        resolve(transcript.trim());
      };
      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        reject(new Error(event.error || "Speech recognition error"));
      };
      recognition.onend = () => {
        recognitionRef.current = null;
      };

      recognition.start();
    });
  }, []);

  const cancel = useCallback(() => {
    recognitionRef.current?.abort();
    recognitionRef.current = null;
  }, []);

  return { listenOnce, cancel };
}

// Some environments (headless browsers, tabs with no audio device) never
// fire the `end` event on a SpeechSynthesisUtterance — this ceiling ensures
// the conversation can always continue instead of hanging on "speaking" forever.
const SPEAK_TIMEOUT_MS = 15000;

/** Wraps browser speechSynthesis for a single-utterance "speak and resolve when done" flow. */
export function useSpeechSynthesis() {
  const speak = useCallback((text: string): Promise<void> => {
    return new Promise((resolve) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        resolve();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      utterance.pitch = 1.0;

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId);
        resolve();
      };
      const timeoutId = setTimeout(finish, SPEAK_TIMEOUT_MS);

      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
    });
  }, []);

  const cancel = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return { speak, cancel };
}
