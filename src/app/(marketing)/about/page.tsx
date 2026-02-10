import { Metadata } from "next";
import { AboutPageContent } from "./AboutPageContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Target Dial and our mission to transform business communications with AI voice technology.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
