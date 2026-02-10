"use client";

import { useEffect, useRef } from "react";

interface CalendarEmbedProps {
  calendarUrl?: string;
  className?: string;
}

export function CalendarEmbed({
  calendarUrl = "https://api.leadconnectorhq.com/widget/booking/YOUR_CALENDAR_ID",
  className,
}: CalendarEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load GHL calendar script if needed
    const existingScript = document.querySelector(
      'script[src*="leadconnectorhq"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src =
        "https://link.msgsndr.com/js/form_embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <iframe
        src={calendarUrl}
        style={{
          width: "100%",
          height: "700px",
          border: "none",
          borderRadius: "12px",
        }}
        scrolling="no"
        title="Book a Demo"
      />
    </div>
  );
}
