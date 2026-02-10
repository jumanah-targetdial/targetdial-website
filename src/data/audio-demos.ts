export interface AudioDemoData {
  id: string;
  title: string;
  description: string;
  audioSrc: string;
  industry: string;
  duration: number;
  iconName: "Phone" | "Shield" | "Stethoscope" | "Scale";
}

export const audioDemos: AudioDemoData[] = [
  {
    id: "lead-engagement",
    title: "Instant Lead Engagement",
    description:
      "Watch how our AI identifies serious buyers and qualifies them in real-time, asking the right questions to gauge intent and timeline.",
    audioSrc: "/audio/demo-lead.mp3",
    industry: "General",
    duration: 45,
    iconName: "Phone",
  },
  {
    id: "insurance-quote",
    title: "Insurance Quote Collection",
    description:
      "Hear the AI collect all necessary information for a homeowner's insurance quote, from property details to coverage preferences.",
    audioSrc: "/audio/demo-insurance.mp3",
    industry: "Insurance",
    duration: 60,
    iconName: "Shield",
  },
  {
    id: "dental-receptionist",
    title: "Multilingual Dental Receptionist",
    description:
      "Experience seamless language switching as our AI helps a Spanish-speaking patient schedule a dental appointment.",
    audioSrc: "/audio/demo-dental.mp3",
    industry: "Dental",
    duration: 55,
    iconName: "Stethoscope",
  },
  {
    id: "lawyer-consultation",
    title: "Legal Consultation Booking",
    description:
      "See how the AI handles an urgent legal matter, qualifying the case and routing to the appropriate attorney.",
    audioSrc: "/audio/demo-lawyer.mp3",
    industry: "Legal",
    duration: 50,
    iconName: "Scale",
  },
];
