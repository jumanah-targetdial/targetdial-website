"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { services } from "@/data/services";
import { getServiceIcon } from "@/lib/icons";

export function ServicesGrid() {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  return (
    <section className="py-24 md:py-36 overflow-hidden">
      <Container>
        {/* Asymmetric Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Our Solutions
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Complete AI
              <br />
              <span className="gradient-text">Voice Solutions</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex items-end"
          >
            <p className="text-lg text-muted-foreground max-w-md lg:ml-auto">
              Everything you need to automate your phone operations.
              Hover over each solution to explore what we offer.
            </p>
          </motion.div>
        </div>

        {/* Overlapping Cards - Horizontal Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative flex h-[500px] md:h-[550px]"
        >
          {services.map((service, index) => {
            const Icon = getServiceIcon(service.iconName);
            const isHovered = hoveredIndex === index;
            const isBeforeHovered = index < hoveredIndex;

            return (
              <motion.div
                key={service.id}
                className="absolute top-0 bottom-0 cursor-pointer"
                style={{
                  left: `${index * 60}px`,
                  zIndex: isHovered ? 50 : services.length - index,
                }}
                animate={{
                  width: isHovered ? "100%" : "120px",
                  x: isBeforeHovered ? -40 : 0,
                }}
                transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                onMouseEnter={() => setHoveredIndex(index)}
              >
                <div
                  className={`h-full rounded-2xl border overflow-hidden transition-all duration-500 ${
                    isHovered
                      ? "bg-gradient-to-br from-card via-card to-primary/5 border-primary/30 shadow-2xl shadow-primary/10"
                      : "bg-card/90 border-border hover:border-primary/20"
                  }`}
                >
                  {/* Collapsed State - Vertical Tab */}
                  <div
                    className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-300 ${
                      isHovered ? "opacity-0 pointer-events-none" : "opacity-100"
                    }`}
                  >
                    <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span
                      className="text-sm font-medium writing-vertical whitespace-nowrap"
                      style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
                    >
                      {service.title}
                    </span>
                  </div>

                  {/* Expanded State */}
                  <div
                    className={`h-full p-8 md:p-12 flex flex-col transition-opacity duration-500 ${
                      isHovered ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/25 mb-6">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-3">
                          {service.title}
                        </h3>
                        <p className="text-muted-foreground max-w-lg">
                          {service.description}
                        </p>
                      </div>
                      <span className="text-6xl md:text-8xl font-bold text-primary/10">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Features */}
                    <div className="grid sm:grid-cols-2 gap-3 mt-auto">
                      {service.features.slice(0, 4).map((feature, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isHovered ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-3 p-3 rounded-xl bg-background/50 border border-border/50"
                        >
                          <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Check className="h-3 w-3 text-primary" />
                          </div>
                          <span className="text-sm">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA - Asymmetric */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex justify-end"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/25 transition-all"
          >
            Explore All Solutions
            <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
