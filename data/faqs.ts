export type Faq = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    id: "parking",
    question: "Is parking available?",
    answer:
      "Yes, we have free on-site parking right behind the building, plus accessible spots near the main entrance.",
  },
  {
    id: "walk-ins",
    question: "Do you accept walk-ins?",
    answer:
      "We primarily see patients by appointment, but we do hold a few same-day slots for urgent walk-ins each morning.",
  },
  {
    id: "telehealth",
    question: "Do you offer telehealth visits?",
    answer:
      "Yes, most of our doctors offer video consultations for follow-ups and non-urgent concerns — just ask when booking.",
  },
];
