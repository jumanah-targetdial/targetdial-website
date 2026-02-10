"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, CheckCircle, XCircle, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { UseCaseData } from "@/data/use-cases";
import { getUseCaseIcon } from "@/lib/icons";
import { staggerContainer, staggerItem, fadeUp, slideInLeft, slideInRight } from "@/lib/animations";
import { CTASection } from "@/components/sections/CTASection";

interface UseCaseDetailContentProps {
  useCase: UseCaseData;
}

export function UseCaseDetailContent({ useCase }: UseCaseDetailContentProps) {
  const Icon = getUseCaseIcon(useCase.iconName);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <Container>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <Link
              href="/use-cases"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Use Cases
            </Link>

            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Content */}
              <div className="lg:w-2/3">
                <Badge variant="gradient" className="mb-4">
                  {useCase.industry}
                </Badge>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                  AI Voice Agents for{" "}
                  <span className="bg-gradient-to-r from-[#48cae4] via-[#0077b6] to-[#0096c7] bg-clip-text text-transparent">
                    {useCase.title}
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  {useCase.description}
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button asChild variant="gradient" size="lg">
                    <Link href="/contact">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/services">View All Services</Link>
                  </Button>
                </div>
              </div>

              {/* Icon */}
              <div className="lg:w-1/3 flex justify-center">
                <div className="relative">
                  <div className="h-40 w-40 md:h-52 md:w-52 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-2xl shadow-primary/25">
                    <Icon className="h-20 w-20 md:h-28 md:w-28 text-white" />
                  </div>
                  <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl -z-10" />
                </div>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card/50 border-y border-border">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-3 gap-8"
          >
            {useCase.stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Key Benefits for {useCase.title}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              How our AI voice agents specifically help your industry succeed.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {useCase.benefits.map((benefit, index) => (
              <motion.div key={index} variants={staggerItem}>
                <Card className="h-full hover:border-primary/50 transition-colors">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <span>{benefit}</span>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Challenges vs Solutions */}
      <section className="py-16 md:py-24 bg-card/30">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Transformation
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how Target Dial solves the biggest challenges in your industry.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Challenges */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center">
                  <XCircle className="h-5 w-5 text-red-500" />
                </div>
                <h3 className="text-xl font-semibold">Common Challenges</h3>
              </div>

              {useCase.challenges.map((challenge, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-red-500/5 border border-red-500/20"
                >
                  <XCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{challenge}</span>
                </div>
              ))}
            </motion.div>

            {/* Solutions */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Target Dial Solutions</h3>
              </div>

              {useCase.solutions.map((solution, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20"
                >
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{solution}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
