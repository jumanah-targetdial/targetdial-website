"use client";

import { motion } from "framer-motion";
import { Clock, DollarSign, Zap, Globe } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AbstractShapes } from "@/components/3d/AbstractShapes";
import { staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";

const benefits = [
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Your AI never sleeps. Answer calls at 2 AM, on holidays, during lunch rush — whenever opportunity calls.",
    highlight: "100% uptime",
  },
  {
    icon: DollarSign,
    title: "Massive Cost Savings",
    description:
      "Replace expensive staffing with AI at a fraction of the cost. No salaries, benefits, or training expenses.",
    highlight: "Save 80%+",
  },
  {
    icon: Zap,
    title: "Instant Response",
    description:
      "Zero hold time. Every caller gets immediate attention, improving satisfaction and conversion rates.",
    highlight: "< 1 second",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description:
      "Serve customers in 20+ languages with native-level fluency. Automatically detect and switch languages.",
    highlight: "20+ languages",
  },
];

export function KeyBenefits() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* 3D Background */}
      <AbstractShapes />

      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/80 via-card/50 to-card/80" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Why Choose Us"
          title="The Target Dial Advantage"
          subtitle="More than just an answering service. A complete voice automation solution."
          gradient
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 gap-8"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={index}
                variants={isLeft ? slideInLeft : slideInRight}
                className="relative group"
              >
                <div className="p-8 rounded-2xl border border-border bg-background/80 backdrop-blur-sm hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
                  {/* Icon */}
                  <div className="mb-6 h-14 w-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/25 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {benefit.description}
                  </p>

                  {/* Highlight stat */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    {benefit.highlight}
                  </div>
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Decorative floating elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-xl"
          />
        </div>
        <div className="absolute bottom-20 right-10 opacity-20">
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-secondary/30 to-accent/30 blur-xl"
          />
        </div>
      </Container>
    </section>
  );
}
