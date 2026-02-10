export interface ServiceData {
  id: string;
  title: string;
  description: string;
  iconName: "Phone" | "PhoneOutgoing" | "Users" | "Bell" | "BarChart3" | "Link2" | "Sparkles";
  features: string[];
}

export const services: ServiceData[] = [
  {
    id: "inbound-voice",
    title: "Inbound AI Voice Agents",
    description:
      "24/7 AI receptionist that answers calls, qualifies leads, books appointments, and routes urgent matters — never missing an opportunity.",
    iconName: "Phone",
    features: [
      "Answer calls instantly, 24/7/365",
      "Qualify leads with custom questions",
      "Book appointments directly into your calendar",
      "Handle FAQs with accurate, natural responses",
      "Route urgent calls to the right person",
    ],
  },
  {
    id: "outbound-voice",
    title: "Outbound AI Voice Agents",
    description:
      "Automated lead follow-up and cold outreach that sounds human. Convert more leads with persistent, personalized callbacks.",
    iconName: "PhoneOutgoing",
    features: [
      "Instant speed-to-lead follow-up",
      "Multi-touch outreach campaigns",
      "Personalized conversations at scale",
      "Voicemail drop and callback scheduling",
      "Lead scoring and qualification",
    ],
  },
  {
    id: "lead-reactivation",
    title: "Lead Reactivation",
    description:
      "Wake up dormant leads and turn old contacts into new customers. Our AI re-engages your database with personalized outreach.",
    iconName: "Users",
    features: [
      "Re-engage leads that went cold",
      "Personalized reactivation campaigns",
      "Track and score reactivated interest",
      "Seamless handoff to sales team",
      "Maximize ROI on past marketing spend",
    ],
  },
  {
    id: "smart-followup",
    title: "Smart Follow-Up System",
    description:
      "Multi-channel automated follow-up across voice, SMS, and email. Never let a lead slip through the cracks again.",
    iconName: "Bell",
    features: [
      "Voice + SMS + Email sequences",
      "AI-powered timing optimization",
      "Personalized message content",
      "Automatic lead nurturing",
      "Real-time engagement tracking",
    ],
  },
  {
    id: "dashboard",
    title: "Real-Time Dashboard",
    description:
      "Full visibility into every call. Listen to recordings, track conversions, and measure ROI with comprehensive analytics.",
    iconName: "BarChart3",
    features: [
      "Call recordings and transcripts",
      "Real-time conversation analytics",
      "Conversion and ROI tracking",
      "Lead quality insights",
      "Performance benchmarking",
    ],
  },
  {
    id: "integrations",
    title: "CRM & Calendar Integration",
    description:
      "Seamlessly connect with your existing tools. Two-way sync with major CRMs, calendars, and automation platforms.",
    iconName: "Link2",
    features: [
      "HubSpot, Salesforce, Pipedrive sync",
      "Google Calendar, Calendly integration",
      "Zapier & Make.com workflows",
      "GoHighLevel native support",
      "Custom API integrations",
    ],
  },
  {
    id: "custom-training",
    title: "Custom AI Training",
    description:
      "AI agents trained specifically for your business. We analyze your website, materials, and processes to create a perfect fit.",
    iconName: "Sparkles",
    features: [
      "Business-specific knowledge base",
      "Custom conversation flows",
      "Industry terminology training",
      "Continuous learning and improvement",
      "Voice and personality customization",
    ],
  },
];
