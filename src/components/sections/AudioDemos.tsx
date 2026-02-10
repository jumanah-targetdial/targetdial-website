"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Headphones, Volume2, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { audioDemos } from "@/data/audio-demos";

export function AudioDemos() {
  const [selectedDemo, setSelectedDemo] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      id="audio-demos"
      ref={containerRef}
      className="py-24 md:py-36 relative overflow-hidden bg-card/30"
    >
      <Container>
        {/* Asymmetric Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Headphones className="h-7 w-7 text-white" />
              </div>
              <span className="text-sm font-medium text-primary">Listen In</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Hear the AI
              <br />
              <span className="gradient-text">in action</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="text-lg text-muted-foreground">
              Real conversations with real AI. These aren&apos;t scripted—listen
              to actual calls our agents handle every day.
            </p>
          </motion.div>
        </div>

        {/* Demo Layout - Asymmetric */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left - Demo Selector */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 space-y-3"
          >
            {audioDemos.map((demo, index) => (
              <motion.button
                key={demo.id}
                onClick={() => setSelectedDemo(index)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 group ${
                  selectedDemo === index
                    ? "bg-primary/10 border-primary/50"
                    : "bg-card border-border hover:border-primary/30"
                }`}
                whileHover={{ x: 8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-12 w-12 rounded-xl flex items-center justify-center transition-all ${
                      selectedDemo === index
                        ? "bg-primary text-white"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {selectedDemo === index ? (
                      <Volume2 className="h-5 w-5" />
                    ) : (
                      <Play className="h-5 w-5 ml-0.5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold mb-0.5">{demo.industry}</p>
                    <p className="text-sm text-muted-foreground truncate">
                      {demo.title}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Right - Player */}
          <motion.div
            style={{ y }}
            className="lg:col-span-8"
          >
            <motion.div
              key={selectedDemo}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <AudioPlayer
                title={audioDemos[selectedDemo].title}
                description={audioDemos[selectedDemo].description}
                audioSrc={audioDemos[selectedDemo].audioSrc}
                industry={audioDemos[selectedDemo].industry}
                iconName={audioDemos[selectedDemo].iconName}
              />
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-4 gap-4 mt-8">
              {[
                { value: "20+", label: "Languages" },
                { value: "<1s", label: "Response" },
                { value: "99.9%", label: "Uptime" },
                { value: "24/7", label: "Available" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center p-4 rounded-xl bg-card border border-border"
                >
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
