import { Metadata } from "next";
import { ContactPageContent } from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Target Dial. Book a demo, ask questions, or speak directly with our AI voice agent.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
