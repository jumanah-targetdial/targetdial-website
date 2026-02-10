import { Integration } from "@/types";

export const integrations: Integration[] = [
  // CRMs
  {
    id: "hubspot",
    name: "HubSpot",
    logo: "/integrations/hubspot.svg",
    category: "crm",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    logo: "/integrations/salesforce.svg",
    category: "crm",
  },
  {
    id: "pipedrive",
    name: "Pipedrive",
    logo: "/integrations/pipedrive.svg",
    category: "crm",
  },
  {
    id: "zendesk",
    name: "Zendesk",
    logo: "/integrations/zendesk.svg",
    category: "crm",
  },
  {
    id: "zoho",
    name: "Zoho",
    logo: "/integrations/zoho.svg",
    category: "crm",
  },
  // Calendars
  {
    id: "google-calendar",
    name: "Google Calendar",
    logo: "/integrations/google-calendar.svg",
    category: "calendar",
  },
  {
    id: "calendly",
    name: "Calendly",
    logo: "/integrations/calendly.svg",
    category: "calendar",
  },
  // Automation
  {
    id: "zapier",
    name: "Zapier",
    logo: "/integrations/zapier.svg",
    category: "automation",
  },
  {
    id: "n8n",
    name: "n8n",
    logo: "/integrations/n8n.svg",
    category: "automation",
  },
  {
    id: "make",
    name: "Make.com",
    logo: "/integrations/make.svg",
    category: "automation",
  },
  {
    id: "slack",
    name: "Slack",
    logo: "/integrations/slack.svg",
    category: "automation",
  },
  // Industry
  {
    id: "gohighlevel",
    name: "GoHighLevel",
    logo: "/integrations/gohighlevel.svg",
    category: "industry",
  },
  {
    id: "next-dental",
    name: "Next Dental",
    logo: "/integrations/next-dental.svg",
    category: "industry",
  },
  {
    id: "open-dental",
    name: "Open Dental",
    logo: "/integrations/open-dental.svg",
    category: "industry",
  },
];
