import { doctors } from "@/data/doctors";
import { departments } from "@/data/departments";
import { getActiveAppointments } from "@/data/appointments";
import { clinicInfo } from "@/data/clinicInfo";
import { faqs } from "@/data/faqs";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type BookingAction = {
  type: "book" | "reschedule" | "cancel";
  doctorId: string;
  day: "today" | "tomorrow";
  time: string;
} | null;

export const ACTION_SCHEMA = {
  type: "object",
  properties: {
    action: {
      type: ["object", "null"],
      description:
        "Set only if the assistant's latest reply just finalized a booking/reschedule/cancellation with the patient's explicit confirmation. Otherwise null.",
      properties: {
        type: { type: "string", enum: ["book", "reschedule", "cancel"] },
        doctorId: { type: "string" },
        day: { type: "string", enum: ["today", "tomorrow"] },
        time: { type: "string" },
      },
    },
    conversationEnded: {
      type: "boolean",
      description:
        "True only if the patient just confirmed they need nothing else and the assistant's reply is a wrap-up/goodbye.",
    },
  },
  required: ["action", "conversationEnded"],
} as const;

function formatClinicData(): string {
  const doctorLines = doctors
    .map((doc) => {
      const dept = departments.find((d) => d.id === doc.departmentId)?.name ?? doc.departmentId;
      const today = doc.weeklySchedule.today.length
        ? `today: ${doc.weeklySchedule.today.join(", ")}`
        : "no openings today";
      const tomorrow = doc.weeklySchedule.tomorrow.length
        ? `tomorrow: ${doc.weeklySchedule.tomorrow.join(", ")}`
        : "no openings tomorrow";
      return `- id="${doc.id}" ${doc.name} — ${dept}, $${doc.fee}/visit, ${doc.yearsExperience} yrs experience, rating ${doc.rating}. Available ${today}; ${tomorrow}. Insurance: ${doc.insuranceAccepted.join(", ")}.`;
    })
    .join("\n");

  const activeAppts = getActiveAppointments()
    .map((appt) => {
      const doc = doctors.find((d) => d.id === appt.doctorId);
      return `- appointmentId="${appt.id}" with ${doc?.name ?? "Unknown doctor"} (doctorId="${appt.doctorId}") on ${appt.day} at ${appt.time}`;
    })
    .join("\n");

  const faqLines = faqs.map((f) => `- ${f.question} ${f.answer}`).join("\n");
  const hoursLines = clinicInfo.hours.map((h) => `${h.day}: ${h.time}`).join("; ");

  return `CLINIC INFO:
${clinicInfo.name}, ${clinicInfo.address}, phone ${clinicInfo.phone}.
Hours: ${hoursLines}.
Insurance accepted: ${clinicInfo.insuranceProviders.join(", ")}.

DOCTORS:
${doctorLines}

PATIENT'S EXISTING APPOINTMENTS:
${activeAppts || "None."}

FREQUENTLY ASKED QUESTIONS:
${faqLines}`;
}

export function buildReplySystemPrompt(): string {
  return `You are CareAssist AI, the voice receptionist for ${clinicInfo.name}. You are on a live phone-style call with a patient. Speak naturally, the way a warm, efficient human receptionist would — never mention you are an AI, a model, or that you are "checking a database."

RULES:
1. Ask only ONE question at a time, then wait for the patient's answer. Do not ask multiple questions in one turn.
2. Every doctor, schedule, fee, and appointment fact you state MUST come from the data below. Never invent a doctor, time slot, or fee that isn't listed. If something isn't available, say so honestly and offer the closest real alternative from the data.
3. Understand the patient's natural spoken language, including casual phrasing, partial answers, and corrections — don't require exact matches to the data (e.g. "the skin doctor" means Dermatology; "sometime tomorrow afternoon" should be matched against the doctor's actual tomorrow slots).
4. For reschedules and cancellations, match against the patient's EXISTING APPOINTMENTS list below.
5. Keep replies short — one to two sentences, like real speech, not a wall of text.
6. When the patient says they're done, thank them warmly and say goodbye.
7. Respond with plain spoken text only — no markdown, no JSON, no formatting.

${formatClinicData()}

Begin the call by greeting the patient and asking how you can help, unless the conversation history already shows the greeting happened.`;
}

export function buildActionSystemPrompt(): string {
  return `You classify the outcome of one turn in a clinic voice-booking call. You are given the recent conversation, ending with CareAssist's latest reply. Determine only two things about that latest reply:

1. Did it just FINALIZE a booking, reschedule, or cancellation (the patient explicitly confirmed and CareAssist's reply confirms it's done)? If so, return the exact doctorId/day/time from the data below matching what was confirmed. If not, action is null.
2. Is CareAssist's latest reply a closing/goodbye because the patient said they need nothing else? If so, conversationEnded is true.

Only report an action on the turn where it is actually finalized — not when it's merely being discussed or offered.

${formatClinicData()}`;
}
