import { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Target Dial terms of service and conditions of use.",
};

export default function TermsPage() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <Container size="small">
        <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </p>

          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing or using Target Dial&apos;s services, you agree to be bound by
            these Terms & Conditions. If you disagree with any part of these terms,
            you may not access our services.
          </p>

          <h2>2. Description of Services</h2>
          <p>
            Target Dial provides AI-powered voice agent services including but not
            limited to:
          </p>
          <ul>
            <li>Inbound and outbound AI voice agents</li>
            <li>Call handling and lead qualification</li>
            <li>Appointment scheduling and CRM integration</li>
            <li>Call analytics and reporting</li>
          </ul>

          <h2>3. User Responsibilities</h2>
          <p>You agree to:</p>
          <ul>
            <li>Provide accurate and complete information</li>
            <li>Use our services in compliance with all applicable laws</li>
            <li>Not use our services for unlawful purposes</li>
            <li>Maintain the confidentiality of your account credentials</li>
            <li>Notify us of any unauthorized use of your account</li>
          </ul>

          <h2>4. Acceptable Use</h2>
          <p>You may not use our services to:</p>
          <ul>
            <li>Violate any laws or regulations</li>
            <li>Harass, abuse, or harm others</li>
            <li>Transmit spam or unsolicited communications</li>
            <li>Infringe on intellectual property rights</li>
            <li>Interfere with our services or security measures</li>
          </ul>

          <h2>5. Payment Terms</h2>
          <p>
            Payment terms are specified in your service agreement. Fees are
            non-refundable unless otherwise stated. We reserve the right to modify
            pricing with 30 days&apos; notice.
          </p>

          <h2>6. Intellectual Property</h2>
          <p>
            All content, features, and functionality of our services are owned by
            Target Dial and are protected by intellectual property laws. You may not
            copy, modify, or distribute our proprietary technology without permission.
          </p>

          <h2>7. Call Recording Consent</h2>
          <p>
            Our AI voice agents may record calls for quality assurance and service
            improvement. You are responsible for ensuring appropriate consent is
            obtained in accordance with applicable laws.
          </p>

          <h2>8. Limitation of Liability</h2>
          <p>
            Target Dial shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages resulting from your use of our
            services. Our total liability shall not exceed the fees paid by you
            in the twelve months preceding the claim.
          </p>

          <h2>9. Disclaimer of Warranties</h2>
          <p>
            Our services are provided &quot;as is&quot; without warranties of any kind. We do
            not guarantee uninterrupted or error-free service. AI responses may not
            always be accurate or appropriate for every situation.
          </p>

          <h2>10. Termination</h2>
          <p>
            Either party may terminate service with 30 days&apos; written notice. We may
            suspend or terminate your access immediately for violation of these terms.
            Upon termination, your right to use our services ceases immediately.
          </p>

          <h2>11. Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless Target Dial from any claims,
            damages, or expenses arising from your use of our services or violation
            of these terms.
          </p>

          <h2>12. Governing Law</h2>
          <p>
            These terms are governed by the laws of Quebec, Canada. Any disputes
            shall be resolved in the courts of Montreal, Quebec.
          </p>

          <h2>13. Changes to Terms</h2>
          <p>
            We reserve the right to modify these terms at any time. We will notify
            you of material changes via email or through our services. Continued use
            after changes constitutes acceptance of the new terms.
          </p>

          <h2>14. Contact Information</h2>
          <p>For questions about these Terms & Conditions:</p>
          <ul>
            <li>Email: info@targetdial.co</li>
            <li>Phone: +1 (888) 790-1107</li>
            <li>Address: Montreal, Canada</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
