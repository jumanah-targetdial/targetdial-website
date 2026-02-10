"use client";

import { motion } from "framer-motion";
import { MessageSquare, Cog, Rocket, BarChart3, Clock, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CalendarEmbed } from "@/components/shared/CalendarEmbed";
import { staggerContainer, staggerItem } from "@/lib/animations";

const steps = [
  {
    icon: MessageSquare,
    number: "01",
    title: "Discovery Call",
    description: "15-minute call to understand your business needs and show you exactly how AI can transform your phone operations.",
    time: "15 min",
  },
  {
    icon: Cog,
    number: "02",
    title: "Custom Configuration",
    description: "We build your AI agent with your business knowledge, scripts, FAQs, and integrate with your existing tools.",
    time: "Same day",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Go Live",
    description: "Simple call forwarding setup. No hardware, no complicated IT. Your AI starts answering calls immediately.",
    time: "< 1 hour",
  },
  {
    icon: BarChart3,
    number: "04",
    title: "Optimize & Scale",
    description: "Monitor performance, review call recordings, and continuously improve your AI's effectiveness.",
    time: "Ongoing",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Clock className="h-4 w-4" />
            From Sign-up to Live in Under 1 Hour
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Getting Started is{" "}
            <span className="gradient-text">Simple</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            No complex integrations. No IT department needed. Just results.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 items-start">
          {/* Steps */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3 space-y-6"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  variants={staggerItem}
                  className="group relative"
                >
                  {/* Connecting line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-7 top-20 w-0.5 h-[calc(100%+1rem)] bg-gradient-to-b from-primary/30 to-transparent hidden md:block" />
                  )}

                  <div className="flex gap-5 p-5 md:p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                    {/* Step Number & Icon */}
                    <div className="relative shrink-0">
                      <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/30 group-hover:scale-105 transition-all">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border-2 border-primary flex items-center justify-center text-xs font-bold text-primary">
                        {step.number.slice(-1)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold">{step.title}</h3>
                        <span className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary font-medium">
                          {step.time}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div className="hidden sm:flex items-center shrink-0">
                      <ArrowRight className="h-5 w-5 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Bottom CTA */}
            <motion.div
              variants={staggerItem}
              className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20"
            >
              <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Rocket className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Most businesses are live within 60 minutes</p>
                <p className="text-sm text-muted-foreground">No technical skills required</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="sticky top-24 rounded-2xl border border-border overflow-hidden bg-card shadow-xl shadow-primary/5">
              <div className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-border">
                <h3 className="text-lg font-semibold mb-1">Book Your Free Demo</h3>
                <p className="text-sm text-muted-foreground">
                  See your AI agent in action in 15 minutes
                </p>
              </div>
              <CalendarEmbed />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
