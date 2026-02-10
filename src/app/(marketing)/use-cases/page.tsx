import { Metadata } from "next";
import { UseCasesPageContent } from "./UseCasesPageContent";

export const metadata: Metadata = {
  title: "Use Cases",
  description:
    "Discover how Target Dial AI voice agents transform businesses across industries. From dental practices to law firms, see real results.",
};

export default function UseCasesPage() {
  return <UseCasesPageContent />;
}
