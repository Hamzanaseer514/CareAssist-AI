export type Department = {
  id: string;
  name: string;
  icon: string;
  description: string;
};

export const departments: Department[] = [
  {
    id: "dermatology",
    name: "Dermatology",
    icon: "Sparkles",
    description: "Skin, hair, and nail care from routine checkups to advanced treatment.",
  },
  {
    id: "cardiology",
    name: "Cardiology",
    icon: "HeartPulse",
    description: "Heart health, blood pressure management, and cardiac screening.",
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    icon: "Baby",
    description: "Comprehensive care for infants, children, and adolescents.",
  },
  {
    id: "dentistry",
    name: "Dentistry",
    icon: "Smile",
    description: "General and cosmetic dental care for the whole family.",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    icon: "Bone",
    description: "Joint, bone, and muscle care, including sports injuries.",
  },
  {
    id: "general-physician",
    name: "General Physician",
    icon: "Stethoscope",
    description: "Everyday health concerns, checkups, and referrals.",
  },
];
