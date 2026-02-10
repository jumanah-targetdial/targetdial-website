export interface UseCaseData {
  id: string;
  slug: string;
  title: string;
  industry: string;
  description: string;
  shortDescription: string;
  iconName: "Stethoscope" | "Scale" | "Shield" | "Heart" | "Building2";
  benefits: string[];
  stats: {
    label: string;
    value: string;
  }[];
  challenges: string[];
  solutions: string[];
}

export const useCases: UseCaseData[] = [
  {
    id: "dental",
    slug: "dental",
    title: "Dental Practices",
    industry: "Healthcare",
    shortDescription:
      "Never miss a patient call again. AI receptionist handles scheduling, confirmations, and new patient inquiries 24/7.",
    description:
      "Transform your dental practice with an AI voice agent that handles patient calls around the clock. From scheduling appointments to answering insurance questions, our AI receptionist keeps your chairs full and your front desk focused on in-office patients.",
    iconName: "Stethoscope",
    benefits: [
      "24/7 appointment scheduling",
      "Automated appointment reminders & confirmations",
      "New patient intake and qualification",
      "Insurance verification assistance",
      "Emergency call routing",
      "Multilingual support (Spanish, French, etc.)",
    ],
    stats: [
      { label: "Reduction in no-shows", value: "40%" },
      { label: "More appointments booked", value: "60%" },
      { label: "Saved per month", value: "$5,000+" },
    ],
    challenges: [
      "Missed calls during busy periods or after hours",
      "High cost of additional front desk staff",
      "Patient no-shows and last-minute cancellations",
      "Difficulty handling multilingual patients",
    ],
    solutions: [
      "AI answers every call instantly, 24/7",
      "Fraction of the cost of hiring staff",
      "Automated reminder system reduces no-shows by 40%",
      "Native-level fluency in 20+ languages",
    ],
  },
  {
    id: "legal",
    slug: "legal",
    title: "Law Firms",
    industry: "Legal",
    shortDescription:
      "Capture every potential client inquiry. AI qualifies cases, schedules consultations, and routes urgent matters.",
    description:
      "Your law firm can't afford to miss client calls. Our AI voice agent captures leads 24/7, qualifies cases based on your criteria, schedules consultations, and ensures urgent matters reach the right attorney immediately.",
    iconName: "Scale",
    benefits: [
      "24/7 client intake and qualification",
      "Case type screening and routing",
      "Consultation scheduling",
      "Urgent matter escalation",
      "Conflict check assistance",
      "Retainer and fee discussion",
    ],
    stats: [
      { label: "Increase in qualified leads", value: "75%" },
      { label: "Faster response time", value: "10x" },
      { label: "Client intake efficiency", value: "85%" },
    ],
    challenges: [
      "Missing calls from potential high-value clients",
      "Inconsistent intake process across staff",
      "After-hours inquiries going unanswered",
      "Time wasted on unqualified leads",
    ],
    solutions: [
      "Never miss a potential client call again",
      "Standardized qualification questions every time",
      "24/7 availability captures after-hours leads",
      "AI pre-qualifies leads before attorney involvement",
    ],
  },
  {
    id: "insurance",
    slug: "insurance",
    title: "Insurance Agencies",
    industry: "Insurance",
    shortDescription:
      "Quote requests handled instantly. AI collects information, answers policy questions, and books appointments.",
    description:
      "Speed wins in insurance. Our AI voice agent captures quote requests instantly, collects all necessary information, answers common policy questions, and books appointments with agents — turning more inquiries into policies.",
    iconName: "Shield",
    benefits: [
      "Instant quote request capture",
      "Information collection automation",
      "Policy question handling",
      "Agent appointment scheduling",
      "Renewal reminder calls",
      "Claims status updates",
    ],
    stats: [
      { label: "Faster quote response", value: "5x" },
      { label: "More policies written", value: "35%" },
      { label: "Reduction in admin time", value: "50%" },
    ],
    challenges: [
      "Slow response to quote requests losing business",
      "Agents spending too much time on admin tasks",
      "Inconsistent follow-up on leads",
      "Policy renewal reminders falling through cracks",
    ],
    solutions: [
      "Instant response captures more quotes",
      "AI handles routine calls, agents focus on selling",
      "Automated multi-touch follow-up sequences",
      "Proactive renewal outreach campaigns",
    ],
  },
  {
    id: "healthcare",
    slug: "healthcare",
    title: "Healthcare & Medical",
    industry: "Healthcare",
    shortDescription:
      "Patient scheduling made effortless. AI handles appointments, prescription refills, and triage routing.",
    description:
      "Healthcare practices are overwhelmed with calls. Our AI voice agent manages patient scheduling, handles prescription refill requests, provides office information, and routes clinical questions appropriately — improving patient experience while reducing staff burden.",
    iconName: "Heart",
    benefits: [
      "Patient appointment scheduling",
      "Prescription refill requests",
      "Lab result notifications",
      "Triage and clinical routing",
      "Insurance verification",
      "HIPAA-compliant conversations",
    ],
    stats: [
      { label: "Reduction in hold times", value: "80%" },
      { label: "Patient satisfaction increase", value: "45%" },
      { label: "Staff hours saved weekly", value: "20+" },
    ],
    challenges: [
      "Long hold times frustrating patients",
      "Staff overwhelmed with routine calls",
      "Difficulty scheduling across multiple providers",
      "After-hours calls going to voicemail",
    ],
    solutions: [
      "Zero hold time with instant AI response",
      "Routine calls handled automatically",
      "Smart scheduling across all providers",
      "24/7 availability for non-urgent needs",
    ],
  },
  {
    id: "real-estate",
    slug: "real-estate",
    title: "Real Estate",
    industry: "Real Estate",
    shortDescription:
      "Capture every buyer and seller lead. AI qualifies prospects, schedules showings, and follows up persistently.",
    description:
      "In real estate, speed to lead is everything. Our AI voice agent responds to inquiries instantly, qualifies buyers and sellers, schedules showings, and follows up persistently — so you never lose a deal to a competitor who responded faster.",
    iconName: "Building2",
    benefits: [
      "Instant lead response",
      "Buyer and seller qualification",
      "Showing scheduling",
      "Property information delivery",
      "Open house follow-up",
      "Listing appointment booking",
    ],
    stats: [
      { label: "Faster lead response", value: "100x" },
      { label: "More showings scheduled", value: "50%" },
      { label: "Lead conversion increase", value: "40%" },
    ],
    challenges: [
      "Leads going cold while agent is busy",
      "Inconsistent follow-up losing deals",
      "Missing calls during showings",
      "Time wasted on unqualified prospects",
    ],
    solutions: [
      "Instant response to every inquiry",
      "Automated persistent follow-up",
      "24/7 availability even during showings",
      "AI pre-qualifies before agent engagement",
    ],
  },
];
