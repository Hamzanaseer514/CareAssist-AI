"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageSquareText, MicOff } from "lucide-react";
import { VoiceOrb, type OrbState } from "./voice-orb";
import { VoiceSubtitle } from "./voice-subtitle";
import { VoiceTranscript } from "./voice-transcript";
import { MicButton } from "./mic-button";
import type { BookingSummary } from "./confirmation-screen";
import { ConfirmationScreen } from "./confirmation-screen";
import { getDoctorById } from "@/data/doctors";
import { departments } from "@/data/departments";
import { useSpeechRecognition, useSpeechSupport, useSpeechSynthesis } from "@/lib/use-speech";
import type { TranscriptLine } from "@/lib/voice-types";

type Phase = "conversation" | "confirmation";
type CallState = "idle" | "speaking" | "listening" | "thinking" | "error";

type ChatApiMessage = { role: "user" | "assistant"; content: string };

type BookingAction = {
  type: "book" | "reschedule" | "cancel";
  doctorId: string;
  day: "today" | "tomorrow";
  time: string;
} | null;

type ActionApiResponse = {
  action: BookingAction;
  conversationEnded: boolean;
  error?: string;
};

let lineIdCounter = 0;
function nextLineId() {
  lineIdCounter += 1;
  return `line-${lineIdCounter}`;
}

/** Streams the assistant's reply, calling onDelta as each text chunk arrives. Returns the full text. */
async function streamReply(
  messages: ChatApiMessage[],
  onDelta: (fullTextSoFar: string) => void
): Promise<string> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  if (!res.ok || !res.body) {
    const data = await res.json().catch(() => ({ error: "Request failed" }));
    throw new Error(data.error ?? "Request failed");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let full = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    full += decoder.decode(value, { stream: true });
    onDelta(full);
  }

  return full.trim();
}

async function classifyAction(messages: ChatApiMessage[]): Promise<ActionApiResponse> {
  const res = await fetch("/api/chat/action", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  return res.json();
}

export function VoiceAssistantOverlay({ onClose }: { onClose: () => void }) {
  const [phase, setPhase] = useState<Phase>("conversation");
  const [callState, setCallState] = useState<CallState>("idle");
  const [orbState, setOrbState] = useState<OrbState>("thinking");
  const [aiLine, setAiLine] = useState("");
  const [aiLineKey, setAiLineKey] = useState("initial");
  const [patientLine, setPatientLine] = useState<string | undefined>();
  const [transcript, setTranscript] = useState<TranscriptLine[]>([]);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [booking, setBooking] = useState<BookingSummary | null>(null);
  const [ended, setEnded] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { recognitionSupported, synthesisSupported } = useSpeechSupport();
  const { listenOnce, cancel: cancelListening } = useSpeechRecognition();
  const { speak, cancel: cancelSpeaking } = useSpeechSynthesis();

  const historyRef = useRef<ChatApiMessage[]>([]);
  const startedRef = useRef(false);
  const streamingLineIdRef = useRef<string | null>(null);

  const applyAction = useCallback((action: BookingAction) => {
    if (!action) return;
    const doc = getDoctorById(action.doctorId);
    if (!doc) return;
    const department = departments.find((d) => d.id === doc.departmentId);
    setBooking({
      doctorName: doc.name,
      departmentName: department?.name ?? "",
      day: action.day,
      time: action.time,
      fee: doc.fee,
      wasReschedule: action.type === "reschedule",
    });
  }, []);

  /** Streams one assistant turn into the subtitle/transcript live, then speaks it and classifies its outcome. */
  const runTurn = useCallback(
    async (messagesForReply: ChatApiMessage[]) => {
      setOrbState("thinking");
      setCallState("thinking");
      setAiLine("");

      const lineId = nextLineId();
      streamingLineIdRef.current = lineId;
      setAiLineKey(lineId);
      let startedStreamingUi = false;

      try {
        const fullReply = await streamReply(messagesForReply, (textSoFar) => {
          if (!textSoFar) return;
          if (!startedStreamingUi) {
            startedStreamingUi = true;
            setOrbState("speaking");
            setCallState("speaking");
            setTranscript((t) => [...t, { id: lineId, speaker: "ai", text: textSoFar }]);
          } else {
            setTranscript((t) =>
              t.map((line) => (line.id === lineId ? { ...line, text: textSoFar } : line))
            );
          }
          setAiLine(textSoFar);
        });

        if (!fullReply) throw new Error("Empty response");

        const updatedHistory: ChatApiMessage[] = [
          ...messagesForReply,
          { role: "assistant", content: fullReply },
        ];
        historyRef.current = updatedHistory;

        // Speak the finished reply and classify its outcome (booking/closing) in parallel.
        const [, classification] = await Promise.all([
          synthesisSupported ? speak(fullReply) : Promise.resolve(),
          classifyAction(updatedHistory),
        ]);

        if (classification.action) {
          applyAction(classification.action);
          setOrbState("listening");
          setTimeout(() => setPhase("confirmation"), 900);
          return;
        }

        if (classification.conversationEnded) {
          setEnded(true);
          setOrbState("listening");
          setCallState("idle");
          return;
        }

        setOrbState("listening");
        setCallState("idle");
      } catch {
        setErrorMessage(
          "CareAssist AI couldn't respond just now. Check your connection and try again."
        );
        setCallState("error");
        setOrbState("listening");
      }
    },
    [applyAction, speak, synthesisSupported]
  );

  const sendToAgent = useCallback(
    async (userText: string) => {
      const updatedHistory = [...historyRef.current, { role: "user" as const, content: userText }];
      historyRef.current = updatedHistory;
      setTranscript((t) => [...t, { id: nextLineId(), speaker: "patient", text: userText }]);
      setPatientLine(userText);
      await runTurn(updatedHistory);
    },
    [runTurn]
  );

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    runTurn([]);
    return () => {
      cancelListening();
      cancelSpeaking();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleMicPress = useCallback(async () => {
    if (!recognitionSupported) {
      setErrorMessage("Speech input isn't supported in this browser. Try Chrome or Edge.");
      return;
    }
    setErrorMessage(null);
    setCallState("listening");
    setOrbState("listening");
    try {
      const transcriptText = await listenOnce();
      if (!transcriptText) {
        setCallState("idle");
        return;
      }
      await sendToAgent(transcriptText);
    } catch {
      setErrorMessage("Didn't catch that — tap the mic and try again.");
      setCallState("idle");
      setOrbState("listening");
    }
  }, [listenOnce, recognitionSupported, sendToAgent]);

  const handleClose = () => {
    cancelListening();
    cancelSpeaking();
    onClose();
  };

  const handleReturnHome = () => {
    cancelListening();
    cancelSpeaking();
    onClose();
  };

  const showMicButton =
    phase === "conversation" && !ended && (callState === "idle" || callState === "error");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 20%, var(--voice-bg-start), var(--voice-bg-end) 70%)",
      }}
    >
      <AnimatePresence mode="wait">
        {phase === "conversation" ? (
          <motion.div
            key="conversation"
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="relative flex h-full w-full flex-col items-center justify-between py-8"
          >
            {/* Top bar */}
            <div className="flex w-full items-center justify-between px-5 sm:px-8">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    background:
                      callState === "listening" ? "#f87171" : "var(--voice-orb-a)",
                  }}
                />
                <span
                  className="font-display text-sm font-medium tracking-wide"
                  style={{ color: "var(--voice-text-muted)" }}
                >
                  CareAssist AI
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTranscriptOpen((o) => !o)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:brightness-125"
                  style={{
                    borderColor: "var(--voice-chip-border)",
                    color: "var(--voice-text-muted)",
                  }}
                  aria-label="Toggle transcript"
                >
                  <MessageSquareText className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:brightness-125"
                  style={{
                    borderColor: "var(--voice-chip-border)",
                    color: "var(--voice-text-muted)",
                  }}
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Center stage */}
            <div className="flex flex-1 flex-col items-center justify-center gap-8">
              <VoiceOrb state={orbState} />
              <VoiceSubtitle aiLine={aiLine} aiLineKey={aiLineKey} patientLine={patientLine} />
            </div>

            {/* Mic control */}
            <div className="flex min-h-[4.5rem] w-full flex-col items-center justify-center gap-2 pb-2">
              {!recognitionSupported && (
                <p
                  className="mb-1 flex items-center gap-1.5 text-xs"
                  style={{ color: "var(--voice-text-muted)" }}
                >
                  <MicOff className="h-3.5 w-3.5" />
                  Speech input isn&rsquo;t supported in this browser
                </p>
              )}
              {errorMessage && (
                <p className="mb-1 text-xs text-red-300">{errorMessage}</p>
              )}
              {ended ? (
                <button
                  type="button"
                  onClick={handleReturnHome}
                  className="rounded-full px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--voice-orb-a), var(--voice-orb-b))",
                  }}
                >
                  Return to homepage
                </button>
              ) : showMicButton ? (
                <MicButton onClick={handleMicPress} label="Tap to speak" />
              ) : (
                <p
                  className="text-xs font-medium uppercase tracking-[0.2em]"
                  style={{ color: "var(--voice-text-muted)" }}
                >
                  {callState === "listening"
                    ? "Listening…"
                    : callState === "thinking"
                      ? "Thinking…"
                      : "Speaking…"}
                </p>
              )}
            </div>

            <VoiceTranscript lines={transcript} open={transcriptOpen} />
          </motion.div>
        ) : (
          booking && (
            <ConfirmationScreen key="confirmation" booking={booking} onDone={handleReturnHome} />
          )
        )}
      </AnimatePresence>
    </motion.div>
  );
}
