"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  PhoneMissed,
  Clock,
  TrendingDown,
  UserX,
  Zap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

const painPoints = [
  {
    icon: PhoneMissed,
    stat: "67%",
    title: "Missed Calls",
    description: "After-hours calls go unanswered",
  },
  {
    icon: Clock,
    stat: "8 sec",
    title: "Patience Limit",
    description: "Before customers hang up",
  },
  {
    icon: TrendingDown,
    stat: "$1.2K",
    title: "Per Lost Lead",
    description: "Average cost of missed opportunity",
  },
  {
    icon: UserX,
    stat: "78%",
    title: "Won't Call Back",
    description: "Voicemail leads that never convert",
  },
];

const solutions = [
  "Answers in under 1 second",
  "Handles complex conversations",
  "Works 24/7/365",
  "Seamless human handoff",
];

export function ProblemSolution() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section ref={containerRef} className="py-24 md:py-36 relative overflow-hidden">
      <Container>
        {/* Problem Section */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mb-32">
          {/* Left - Big Statement */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-red-500/10 text-red-500 text-sm font-medium mb-6">
              The Problem
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Your phones are
              <br />
              <span className="text-red-500">costing you</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Every missed call is revenue walking out the door.
              Here&apos;s what&apos;s happening right now while you read this.
            </p>
            <div className="h-1 w-32 bg-gradient-to-r from-red-500 to-red-500/0 rounded-full" />
          </motion.div>

          {/* Right - Pain Points */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-4">
              {painPoints.map((point, index) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className="h-full p-6 rounded-2xl bg-card border border-border hover:border-red-500/30 transition-all duration-300">
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 p-3 rounded-xl bg-red-500/10 group-hover:bg-red-500/20 transition-colors">
                          <Icon className="h-5 w-5 text-red-500" />
                        </div>
                        <div>
                          <span className="text-3xl font-bold text-red-500 block mb-1">
                            {point.stat}
                          </span>
                          <h3 className="font-semibold mb-1">{point.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {point.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex items-center gap-6 mb-32"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <motion.div
            style={{ rotate }}
            className="shrink-0 h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-xl shadow-primary/25"
          >
            <Zap className="h-8 w-8 text-white" />
          </motion.div>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </motion.div>

        {/* Solution Section */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left - Solution Card */}
          <motion.div
            style={{ scale }}
            className="lg:col-span-7 lg:order-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden"
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10" />

              <div className="relative p-8 md:p-12">
                <h3 className="text-3xl md:text-4xl font-bold mb-8">
                  Turn every call into
                  <br />
                  <span className="gradient-text">an opportunity</span>
                </h3>

                <div className="space-y-4 mb-10">
                  {solutions.map((solution, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm"
                    >
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{solution}</span>
                    </motion.div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:shadow-lg hover:shadow-primary/25 transition-all"
                >
                  Start Converting Calls
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Decorative */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl" />
            </motion.div>
          </motion.div>

          {/* Right - Statement */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 lg:order-1 flex flex-col justify-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 w-fit">
              The Solution
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              AI that never
              <br />
              <span className="gradient-text">misses a beat</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Your AI receptionist works around the clock, handling calls with
              the warmth of a human and the reliability of a machine.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
