"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Phone, Calendar, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { HeroScene } from "@/components/3d/HeroScene";
import { SITE_CONFIG } from "@/lib/constants";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden"
    >
      <HeroScene />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content - Takes 7 columns */}
          <motion.div
            style={{ y, opacity }}
            className="lg:col-span-7"
          >
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium">AI-Powered Voice Automation</span>
            </motion.div>

            {/* Main Headline - Left Aligned */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
            >
              Never Miss
              <br />
              a Call.{" "}
              <span className="gradient-text">Ever.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-muted-foreground mb-10 max-w-xl"
            >
              AI voice agents that answer calls, qualify leads, and book
              appointments 24/7.{" "}
              <span className="text-foreground font-semibold">
                10x better than voicemail.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Button asChild variant="gradient" size="xl" className="group">
                <Link href="/contact">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book a Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="group">
                <a href={`tel:${SITE_CONFIG.contact.phone}`}>
                  <Phone className="mr-2 h-5 w-5" />
                  Try AI Now
                </a>
              </Button>
            </motion.div>

            {/* Trust Badges - Horizontal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                Live in under 1 hour
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                Cancel anytime
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            {/* Floating Stats Cards */}
            <div className="relative h-[400px] lg:h-[500px]">
              {/* Card 1 - Top Right */}
              <motion.div
                initial={{ opacity: 0, y: 20, rotate: 3 }}
                animate={{ opacity: 1, y: 0, rotate: 3 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="absolute top-0 right-0 w-64 p-6 rounded-2xl bg-card border border-border shadow-xl"
              >
                <div className="text-4xl font-bold gradient-text mb-2">20K+</div>
                <div className="text-sm text-muted-foreground">Calls handled this month</div>
              </motion.div>

              {/* Card 2 - Middle Left */}
              <motion.div
                initial={{ opacity: 0, y: 20, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: -2 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="absolute top-32 left-0 w-72 p-6 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-xl"
              >
                <div className="text-5xl font-bold mb-2">$250K+</div>
                <div className="text-sm opacity-90">Saved for our clients</div>
              </motion.div>

              {/* Card 3 - Bottom Right */}
              <motion.div
                initial={{ opacity: 0, y: 20, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 2 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ rotate: 0, scale: 1.05 }}
                className="absolute bottom-0 right-8 w-56 p-6 rounded-2xl bg-card border border-border shadow-xl"
              >
                <div className="text-4xl font-bold gradient-text mb-2">6K+</div>
                <div className="text-sm text-muted-foreground">Meetings booked</div>
              </motion.div>

              {/* Play Demo Button - Center */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-2xl group"
              >
                <div className="h-14 w-14 rounded-full bg-primary flex items-center justify-center">
                  <Play className="h-6 w-6 text-white ml-1" />
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
