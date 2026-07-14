# CareAssist AI — Voice Receptionist MVP UI — Design Spec

**Date:** 2026-07-14
**Status:** Approved for implementation
**Scope:** UI-only prototype. No backend, no auth, no database, no real APIs, no real speech recognition/synthesis. All data and conversation logic is local/hardcoded, simulating a real-time AI voice receptionist experience for stakeholder demos.

## Goal

A stakeholder should be able to open the landing page, click **"Talk to AI Receptionist"** (the primary CTA — see Page 1 note on labeling below), and experience what feels like a real, intelligent voice conversation with a clinic's AI receptionist — booking, rescheduling, canceling, checking availability, or asking questions — ending in a polished confirmation screen. Everything is powered by local JSON and a client-side "conversation engine" that looks up real data based on the conversation's path, so different paths produce genuinely different, data-accurate outcomes rather than one fixed script.

This is **not a chatbot** and **not a traditional booking form**. The primary interaction is a natural, voice-styled conversation that plays out largely on its own — the user should feel like they are listening to and speaking with an AI receptionist, not filling out fields or clicking through screens.

## Tech Stack

- Next.js 14 (App Router), React, TypeScript
- Tailwind CSS + shadcn/ui components
- Framer Motion for animation
- Lucide Icons
- No backend, no API routes performing real work, no persistence beyond in-memory React state

## Visual Direction

Design the interface using your own UI/UX expertise. Create a modern, premium, and presentation-ready healthcare SaaS experience. Choose the most appropriate color palette, typography, spacing, animations, and overall visual language. The UI should feel like a polished commercial product rather than a template.

The one structural constraint carried over from the product concept: the voice experience should read as a distinct, immersive "you've entered the AI" moment compared to the landing page — but the specific palette, contrast approach, and typographic system to achieve that are left to your design judgment.

## Data Layer

All under `/data/*.json` (or `.ts` files exporting typed consts — implementer's call, consistent typing preferred).

- **`doctors.json`** — 6-8 doctors. Fields: `id`, `name`, `department`, `photoUrl` (placeholder/avatar), `bio`, `yearsExperience`, `fee`, `rating`, `weeklySchedule` (map of day → available time slots), `insuranceAccepted` (string array).
- **`departments.json`** — 5-6 departments: Dermatology, Cardiology, Pediatrics, Dentistry, Orthopedics, General Physician. Fields: `id`, `name`, `icon` (lucide icon name), `description`.
- **`appointments.json`** — a handful (3-5) of pre-existing dummy appointments with patient name, doctor id, date/time, status — used as the target records for reschedule/cancel demo flows.
- **`clinicInfo.json`** — clinic name, address, phone, hours per weekday, insurance providers accepted.
- **`faqs.json`** — clinic Q&A pairs (parking, walk-ins, telehealth, etc.) for general-question intent.
- **`conversationEngine.ts`** — pure functions that, given current flow state + a selected chip (intent/department/doctor/date/time/etc.), return: (a) the next AI line (string, possibly templated with real looked-up data), and (b) the next set of reply chips (with their underlying values). This is the component that makes the demo feel like real search: e.g. selecting "Cardiology" vs "Dermatology" pulls different doctors/slots/fees from the same lookup logic, rather than the UI branching on hardcoded per-intent scripts.

## Page 1 — Landing Page (`/app/page.tsx`)

Deliberately minimal — closer to a single-purpose product landing page (think OpenAI's homepage restraint) than a full clinic marketing site. The voice experience is the product's selling point and should dominate the demo, not the landing page.

- Minimal header: clinic wordmark ("ABC Clinic" + small "Powered by CareAssist AI" badge) only — no multi-section nav to anchor to, since there's little below the fold to jump to.
- Large hero: headline + short one-to-two-line description introducing the AI receptionist concept, and one prominent, unmissable CTA button labeled **"Talk to AI Receptionist"** (primary label; supporting microcopy near/below the button may reference "Book Appointment with AI Voice" so both phrasings from the product brief are represented). This single button is the primary (effectively only) action on the page.
- One supporting visual: an illustration or lightweight AI visualization (e.g. a static/idle preview of the orb, or an abstract sound-wave/voice motif) that hints at the voice experience without trying to explain it — the goal is intrigue, not a feature tour.
- A small, brief "How it works" section below the fold (3 short steps max, e.g. Talk → AI understands → Appointment booked) for scroll-down context — not a features grid, not department/doctor listings.
- Simple footer with minimal clinic info (from `clinicInfo.json`).
- Clicking the primary CTA triggers a Framer Motion transition (scale + fade / shared-element feel) that takes over the full viewport into the Voice Assistant Experience. This is implemented as an overlay/full-screen component mounted over the landing page (not a route navigation), so it feels immersive and instantaneous rather than a page load.

Department and doctor data (`departments.json`, `doctors.json`) are not surfaced as browsable landing-page content in this MVP — they exist purely to power the conversation engine once the user is inside the voice experience.

## Page 2 — Voice Assistant Experience (`/components/voice-assistant/*`)

Full-screen immersive takeover, visually distinct from the landing page. Structure:

- **Top bar:** close (X) button (returns to landing page, unmounting the overlay and resetting conversation state), small "CareAssist AI" label/logo, transcript toggle (reveals a scrollable live transcript of the conversation so far).
- **Center stage — animated orb:** a single Framer Motion component with three visual states:
  - *Listening* (waiting on the patient's spoken turn): soft pulsing concentric rings, gentle brightness, subtle ripple.
  - *Thinking* (after the patient's turn, before the AI responds): orb contracts slightly, rotating gradient/shimmer effect, brief (~600-900ms).
  - *Speaking* (AI line is being delivered): orb pulses with a fake amplitude animation (randomized bar/ring scale pulses) timed roughly to the subtitle text reveal duration.
- **Live transcript / subtitles:** the current AI line and the patient's line each appear as live captions (typewriter or staggered fade-in reveal, timed with realistic delays) — not chat bubbles. This is the primary way the user follows the conversation, reinforcing that it's a spoken exchange, not a text thread.
- **Automatic conversation progression:** the demo conversation advances on its own via timers, local state, and predefined JSON responses along a default scripted path (greet → patient intent → AI listens → AI thinks → AI responds → follow-up question → patient responds → booking → confirmation). The user does not need to act for the demo to proceed — it should feel continuous and natural, like watching/overhearing a real call.
- **Optional reply chips:** at branch points, lightweight suggestion chips may appear as an optional helper, letting the user redirect the conversation (e.g. choose a different department or intent) instead of waiting for the default path. Chips are never required to advance the conversation and must never dominate the screen the way a form would — they're a quiet override, not the primary interaction. If the user doesn't act, the default scripted path continues automatically after a short pause.
- No free-text or microphone input in this MVP — the "voice" experience is fully conveyed through the orb animation, timing, and live transcript/subtitles.

## Conversation Flow

Opening AI line (always): *"Hello! Welcome to ABC Clinic. How can I help you today?"*

By default, the conversation auto-plays down a scripted path (the dermatologist-booking demo described below) with realistic listen/think/speak pacing and no action required. At the opening turn, and at each branch point thereafter, optional suggestion chips are available covering the 5 intents:
1. Book an appointment
2. Reschedule an appointment
3. Cancel an appointment
4. Check doctor availability
5. Ask about fees / clinic info

If the user taps a chip, the conversation engine redirects to that intent's sub-flow using real data; if they don't, the default path continues automatically after a short pause. Each intent drives a short (2-4 turn) sub-flow via the conversation engine:

- **Book:** department mentioned/selected → engine surfaces matching doctors (from `doctors.json`) → doctor selected → engine surfaces that doctor's real available slots (from `weeklySchedule`, filtered to near-term days for demo plausibility, e.g. "today"/"tomorrow") → time selected → confirmation.
- **Reschedule:** engine shows existing dummy appointment(s) from `appointments.json` (e.g. "You have an appointment with Dr. Sarah tomorrow at 11:00 AM") → new time selected from that doctor's real remaining slots → confirmation.
- **Cancel:** engine shows existing dummy appointment(s) → cancellation confirmed → cancellation acknowledgment (not the full confirmation-card screen, a lighter inline acknowledgment then return to "anything else?").
- **Check availability:** department or doctor named → engine returns real next-available slots.
- **Fees / clinic info:** resolves in 1-2 turns directly from `doctors.json` (fee) or `clinicInfo.json`/`faqs.json` (hours, address, insurance, general FAQ) — optional shortcut chips here cover common FAQs (e.g. "Consultation fees", "Clinic timings", "Insurance accepted", "Parking/walk-ins").

Every sub-flow that doesn't end in a full booking ends by returning to an **"Anything else?"** moment offering the remaining intents (as optional chips) plus a default "No, that's all" continuation (which triggers a warm sign-off AI line and auto-advances to a "Return to homepage" prompt). This lets a stakeholder chain multiple demo flows in one sitting without restarting, or simply let the whole thing play out hands-free.

## Confirmation Screen

Triggered only on a successful **booking** or **reschedule** (cancel gets a lighter inline acknowledgment as noted above). The voice-experience view transitions (scale+fade, Framer Motion) into a confirmation card:
- Success checkmark animation
- Doctor photo, name, department
- Date/time of appointment
- Consultation fee
- Clinic address (from `clinicInfo.json`)
- Actions: "Add to calendar" (visual only, non-functional), "Done" (returns to landing page, resets conversation state)

## Out of Scope (explicitly)

This is only a showcase prototype. There should be:

- No backend
- No authentication or user accounts
- No APIs
- No database or persistence across sessions
- No real speech recognition or speech synthesis implementation
- No LLM integration
- No free-text input / NLP intent matching
- No real calendar integration
- No mobile-native app — this is a responsive web UI prototype only (should look good on desktop primarily, reasonable on tablet/mobile but not the focus)

Everything is simulated using hardcoded JSON and local state while giving the impression of a real AI-powered receptionist.

## Open Implementation Notes

- Conversation state (current flow, selected department/doctor/date/time, transcript history, whether the user has diverged from the default auto-play path) lives in React state local to the voice-assistant overlay component; resets when the overlay is closed/reopened.
- Timing constants (thinking delay, speaking reveal speed, auto-advance pause length) should be centralized (e.g. a small config object) so pacing can be tuned without hunting through components.
- Doctor photos: use generated placeholder avatars (e.g. initials-based or a placeholder avatar service/local static assets) since no real photography is available — should still look premium, not like broken image icons.

## Success Criteria

A stakeholder should be able to open the application, click **"Book Appointment with AI Voice"**, experience a realistic AI voice receptionist conversation, and immediately understand the product's value. Although all interactions are simulated using local JSON, the prototype should feel polished, natural, and convincing enough to demonstrate the concept without requiring any backend implementation.
