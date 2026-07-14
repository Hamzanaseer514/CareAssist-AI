export type Speaker = "ai" | "patient";

export type TranscriptLine = {
  id: string;
  speaker: Speaker;
  text: string;
};
