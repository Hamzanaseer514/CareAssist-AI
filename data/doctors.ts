export type WeeklySchedule = {
  today: string[];
  tomorrow: string[];
};

export type Doctor = {
  id: string;
  name: string;
  departmentId: string;
  initials: string;
  bio: string;
  yearsExperience: number;
  fee: number;
  rating: number;
  weeklySchedule: WeeklySchedule;
  insuranceAccepted: string[];
};

export const doctors: Doctor[] = [
  {
    id: "dr-sarah-lin",
    name: "Dr. Sarah Lin",
    departmentId: "dermatology",
    initials: "SL",
    bio: "Board-certified dermatologist specializing in medical and cosmetic skin care.",
    yearsExperience: 11,
    fee: 80,
    rating: 4.9,
    weeklySchedule: { today: ["3:30 PM", "5:00 PM"], tomorrow: ["11:00 AM", "2:00 PM", "4:15 PM"] },
    insuranceAccepted: ["Blue Shield", "Aetna", "Cigna"],
  },
  {
    id: "dr-marcus-reyes",
    name: "Dr. Marcus Reyes",
    departmentId: "dermatology",
    initials: "MR",
    bio: "Focuses on acne, eczema, and skin cancer screening for all ages.",
    yearsExperience: 7,
    fee: 70,
    rating: 4.7,
    weeklySchedule: { today: ["1:00 PM"], tomorrow: ["9:30 AM", "1:15 PM"] },
    insuranceAccepted: ["Aetna", "United Healthcare"],
  },
  {
    id: "dr-elena-castillo",
    name: "Dr. Elena Castillo",
    departmentId: "cardiology",
    initials: "EC",
    bio: "Cardiologist with a focus on preventive heart health and hypertension.",
    yearsExperience: 15,
    fee: 120,
    rating: 4.9,
    weeklySchedule: { today: ["4:00 PM"], tomorrow: ["10:00 AM", "1:30 PM"] },
    insuranceAccepted: ["Blue Shield", "Medicare", "Cigna"],
  },
  {
    id: "dr-omar-farouk",
    name: "Dr. Omar Farouk",
    departmentId: "pediatrics",
    initials: "OF",
    bio: "Pediatrician dedicated to childhood development and preventive care.",
    yearsExperience: 9,
    fee: 65,
    rating: 4.8,
    weeklySchedule: { today: ["2:00 PM", "3:00 PM"], tomorrow: ["9:00 AM", "11:30 AM"] },
    insuranceAccepted: ["Aetna", "Blue Shield", "United Healthcare"],
  },
  {
    id: "dr-priya-nair",
    name: "Dr. Priya Nair",
    departmentId: "dentistry",
    initials: "PN",
    bio: "General and cosmetic dentist known for gentle, patient-first care.",
    yearsExperience: 12,
    fee: 90,
    rating: 5.0,
    weeklySchedule: { today: ["10:30 AM"], tomorrow: ["9:00 AM", "12:00 PM", "3:00 PM"] },
    insuranceAccepted: ["Cigna", "Delta Dental"],
  },
  {
    id: "dr-james-whitfield",
    name: "Dr. James Whitfield",
    departmentId: "orthopedics",
    initials: "JW",
    bio: "Orthopedic surgeon specializing in sports injuries and joint pain.",
    yearsExperience: 18,
    fee: 110,
    rating: 4.8,
    weeklySchedule: { today: ["5:30 PM"], tomorrow: ["10:15 AM", "2:45 PM"] },
    insuranceAccepted: ["Blue Shield", "Medicare"],
  },
  {
    id: "dr-anna-kowalski",
    name: "Dr. Anna Kowalski",
    departmentId: "general-physician",
    initials: "AK",
    bio: "General physician providing whole-person, everyday health care.",
    yearsExperience: 10,
    fee: 55,
    rating: 4.7,
    weeklySchedule: { today: ["9:30 AM", "12:30 PM", "4:30 PM"], tomorrow: ["8:30 AM", "11:00 AM"] },
    insuranceAccepted: ["Aetna", "Cigna", "United Healthcare"],
  },
];

export function getDoctorsByDepartment(departmentId: string): Doctor[] {
  return doctors.filter((doc) => doc.departmentId === departmentId);
}

export function getDoctorById(doctorId: string): Doctor | undefined {
  return doctors.find((doc) => doc.id === doctorId);
}
