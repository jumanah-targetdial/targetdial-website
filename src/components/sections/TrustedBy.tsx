"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { integrations } from "@/data/integrations";

export function TrustedBy() {
  // Triple the integrations for seamless infinite scroll
  const tripleIntegrations = [...integrations, ...integrations, ...integrations];

  return (
    <section className="py-16 md:py-20 border-y border-border bg-card/30">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
            Seamless Integrations
          </span>
          <h3 className="text-xl md:text-2xl font-bold">
            Works With Your Existing Tools
          </h3>
        </motion.div>
      </Container>

      {/* Infinite scroll container */}
      <div className="relative overflow-hidden">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 md:w-48 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Scrolling logos - Row 1 */}
        <motion.div
          className="flex gap-8 md:gap-12 items-center py-4"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {tripleIntegrations.map((integration, index) => (
            <div
              key={`${integration.id}-${index}`}
              className="flex flex-col items-center justify-center shrink-0 group"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-background border border-border p-4 flex items-center justify-center grayscale hover:grayscale-0 opacity-70 hover:opacity-100 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                <Image
                  src={integration.logo}
                  alt={integration.name}
                  width={56}
                  height={56}
                  className="object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('span')) {
                      const textEl = document.createElement('span');
                      textEl.className = 'text-xs font-semibold text-muted-foreground text-center';
                      textEl.textContent = integration.name;
                      parent.appendChild(textEl);
                    }
                  }}
                />
              </div>
              <span className="mt-2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                {integration.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <Container>
        {/* Category tags */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {["CRMs", "Calendars", "Automation", "Industry Tools"].map((category) => (
            <span
              key={category}
              className="px-4 py-1.5 text-xs rounded-full bg-muted/50 text-muted-foreground border border-border"
            >
              {category}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
