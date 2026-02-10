import { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Target Dial privacy policy and data handling practices.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <Container size="small">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </p>

          <h2>1. Introduction</h2>
          <p>
            Target Dial (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to protecting your privacy.
            This Privacy Policy explains how we collect, use, disclose, and safeguard
            your information when you use our AI voice agent services.
          </p>

          <h2>2. Information We Collect</h2>
          <h3>2.1 Information You Provide</h3>
          <p>We may collect information you provide directly to us, including:</p>
          <ul>
            <li>Contact information (name, email address, phone number)</li>
            <li>Business information (company name, industry, size)</li>
            <li>Communication preferences</li>
            <li>Any other information you choose to provide</li>
          </ul>

          <h3>2.2 Call Data</h3>
          <p>When you use our AI voice agent services, we may collect:</p>
          <ul>
            <li>Call recordings and transcripts</li>
            <li>Call metadata (duration, time, caller ID when available)</li>
            <li>Information collected during conversations</li>
          </ul>

          <h3>2.3 Automatically Collected Information</h3>
          <p>We automatically collect certain information when you visit our website:</p>
          <ul>
            <li>Device and browser information</li>
            <li>IP address and location data</li>
            <li>Usage data and analytics</li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Provide and improve our AI voice agent services</li>
            <li>Process appointments and lead information</li>
            <li>Communicate with you about our services</li>
            <li>Analyze usage patterns and improve our technology</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>4. Data Sharing and Disclosure</h2>
          <p>We may share your information with:</p>
          <ul>
            <li>Service providers who assist in our operations</li>
            <li>Your designated CRM and calendar integrations</li>
            <li>Legal authorities when required by law</li>
          </ul>
          <p>We do not sell your personal information to third parties.</p>

          <h2>5. Data Security</h2>
          <p>
            We implement appropriate technical and organizational measures to protect
            your information against unauthorized access, alteration, disclosure, or
            destruction.
          </p>

          <h2>6. Data Retention</h2>
          <p>
            We retain your information for as long as necessary to provide our services
            and fulfill the purposes described in this policy. Call recordings are
            retained according to your service agreement.
          </p>

          <h2>7. Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Delete your information</li>
            <li>Object to processing</li>
            <li>Data portability</li>
          </ul>

          <h2>8. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:
          </p>
          <ul>
            <li>Email: info@targetdial.co</li>
            <li>Phone: +1 (888) 790-1107</li>
            <li>Address: Montreal, Canada</li>
          </ul>

          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you
            of any changes by posting the new policy on this page and updating the
            &quot;Last updated&quot; date.
          </p>
        </div>
      </Container>
    </section>
  );
}
