import { Metadata } from "next";
import { ServicesPageContent } from "./ServicesPageContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore our complete suite of AI voice automation services. From inbound call handling to lead reactivation, we have everything you need.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}
