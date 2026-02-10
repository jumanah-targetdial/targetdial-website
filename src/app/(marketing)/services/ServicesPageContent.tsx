"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { services } from "@/data/services";
import { getServiceIcon } from "@/lib/icons";
import { staggerContainer, staggerItem, fadeUp } from "@/lib/animations";
import { CTASection } from "@/components/sections/CTASection";

export function ServicesPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="gradient" className="mb-6">
              Our Services
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Complete AI Voice{" "}
              <span className="bg-gradient-to-r from-[#48cae4] via-[#0077b6] to-[#0096c7] bg-clip-text text-transparent">
                Solutions
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Everything you need to automate your phone operations. From
              answering calls to booking appointments, our AI handles it all.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-12"
          >
            {services.map((service, index) => {
              const Icon = getServiceIcon(service.iconName);
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={service.id}
                  variants={staggerItem}
                  className={`flex flex-col ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  } gap-8 lg:gap-16 items-center`}
                >
                  {/* Icon/Visual */}
                  <div className="lg:w-1/3 flex justify-center">
                    <div className="relative">
                      <div className="h-32 w-32 md:h-40 md:w-40 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl shadow-primary/25">
                        <Icon className="h-16 w-16 md:h-20 md:w-20 text-white" />
                      </div>
                      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl -z-10" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="lg:w-2/3">
                    <Badge variant="secondary" className="mb-4">
                      Service {String(index + 1).padStart(2, "0")}
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6">
                      {service.description}
                    </p>

                    <ul className="grid sm:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-muted-foreground"
                        >
                          <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button asChild variant="outline">
                      <Link href="/contact">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
