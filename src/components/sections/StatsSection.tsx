"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Phone, DollarSign, Calendar, TrendingUp } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";

const stats = [
  {
    icon: Phone,
    value: 20000,
    suffix: "+",
    label: "Calls Handled",
    description: "Every call answered instantly",
  },
  {
    icon: DollarSign,
    value: 250000,
    prefix: "$",
    suffix: "+",
    label: "Client Savings",
    description: "Reduced operational costs",
  },
  {
    icon: Calendar,
    value: 6000,
    suffix: "+",
    label: "Meetings Booked",
    description: "Qualified appointments",
  },
  {
    icon: TrendingUp,
    value: 98,
    suffix: "%",
    label: "Satisfaction Rate",
    description: "Customer happiness score",
  },
];

export function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <section ref={containerRef} className="py-24 md:py-36 relative overflow-hidden">
      {/* Background Elements */}
      <motion.div
        style={{ x: x1 }}
        className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl"
      />
      <motion.div
        style={{ x: x2 }}
        className="absolute bottom-20 -right-20 w-96 h-96 rounded-full bg-secondary/5 blur-3xl"
      />

      <Container className="relative z-10">
        {/* Asymmetric Header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Results that
              <br />
              <span className="gradient-text">speak volumes</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 lg:col-start-8 flex items-end"
          >
            <p className="text-lg text-muted-foreground">
              Real numbers from real businesses. These aren&apos;t projections—they&apos;re
              results from companies using Target Dial right now.
            </p>
          </motion.div>
        </div>

        {/* Stats Grid - Asymmetric */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group ${isEven ? "lg:mt-0" : "lg:mt-12"}`}
              >
                <div className="h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 relative overflow-hidden">
                  {/* Background number */}
                  <span className="absolute -right-4 -top-4 text-[120px] font-bold text-primary/5 leading-none">
                    {index + 1}
                  </span>

                  {/* Icon */}
                  <div className="relative mb-6 h-14 w-14 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center group-hover:from-primary group-hover:to-secondary transition-all duration-500">
                    <Icon className="h-7 w-7 text-primary group-hover:text-white transition-colors duration-500" />
                  </div>

                  {/* Counter */}
                  <div className="relative text-4xl md:text-5xl font-bold mb-2">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>

                  {/* Label & Description */}
                  <h3 className="text-lg font-semibold mb-1">{stat.label}</h3>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
