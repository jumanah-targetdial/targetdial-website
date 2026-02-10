import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://targetdial.co"),
  title: {
    default: "Target Dial - AI Voice Agents for Business",
    template: "%s | Target Dial",
  },
  description:
    "Automate your calls and leads with AI voice agents. 24/7 availability, instant response, and seamless integrations. 10x better than voicemail, 10x cheaper than hiring staff.",
  keywords: [
    "AI voice agent",
    "AI receptionist",
    "voice AI",
    "lead automation",
    "call automation",
    "AI phone answering",
    "virtual receptionist",
    "business phone AI",
  ],
  authors: [{ name: "Target Dial" }],
  creator: "Target Dial",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://targetdial.co",
    siteName: "Target Dial",
    title: "Target Dial - AI Voice Agents for Business",
    description:
      "Automate your calls and leads with AI voice agents. 24/7 availability, instant response, and seamless integrations.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Target Dial - AI Voice Agents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Target Dial - AI Voice Agents for Business",
    description:
      "Automate your calls and leads with AI voice agents. 24/7 availability, instant response.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
