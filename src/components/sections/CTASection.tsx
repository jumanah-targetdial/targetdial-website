"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { AbstractShapes } from "@/components/3d/AbstractShapes";
import { SITE_CONFIG } from "@/lib/constants";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function CTASection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      <AbstractShapes />

      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <Container className="relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.h2
            variants={staggerItem}
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Ready to{" "}
            <span className="gradient-text">
              Transform
            </span>{" "}
            Your Phones?
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-lg md:text-xl text-muted-foreground mb-10"
          >
            Join 100+ businesses that never miss a call. Get started with a free
            demo and see how AI can revolutionize your phone operations.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild variant="gradient" size="xl" className="group">
              <Link href="/contact">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your Free Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl">
              <a href={`tel:${SITE_CONFIG.contact.phone}`}>
                <Phone className="mr-2 h-5 w-5" />
                Call & Speak with AI
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Setup in under 1 hour
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Cancel anytime
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
