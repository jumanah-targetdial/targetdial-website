"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCases } from "@/data/use-cases";
import { getUseCaseIcon } from "@/lib/icons";
import { staggerContainer, staggerItem, fadeUp } from "@/lib/animations";
import { CTASection } from "@/components/sections/CTASection";

export function UseCasesPageContent() {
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
              Industries We Serve
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              AI Voice Agents for{" "}
              <span className="bg-gradient-to-r from-[#48cae4] via-[#0077b6] to-[#0096c7] bg-clip-text text-transparent">
                Every Industry
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Whether you&apos;re in healthcare, legal, insurance, or real estate,
              our AI adapts to your specific needs and industry requirements.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Use Cases Grid */}
      <section className="py-16 md:py-24">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {useCases.map((useCase) => {
              const Icon = getUseCaseIcon(useCase.iconName);
              return (
                <motion.div key={useCase.id} variants={staggerItem}>
                  <Link href={`/use-cases/${useCase.slug}`}>
                    <Card className="group h-full hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                      <CardHeader className="p-8">
                        <div className="flex items-start justify-between mb-6">
                          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                            <Icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                          </div>
                          <ArrowUpRight className="h-6 w-6 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>

                        <Badge variant="secondary" className="w-fit mb-3">
                          {useCase.industry}
                        </Badge>

                        <CardTitle className="text-2xl mb-3 group-hover:text-primary transition-colors">
                          {useCase.title}
                        </CardTitle>

                        <CardDescription className="text-base mb-6">
                          {useCase.shortDescription}
                        </CardDescription>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                          {useCase.stats.map((stat, index) => (
                            <div key={index} className="text-center">
                              <div className="text-xl font-bold text-primary">
                                {stat.value}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {stat.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardHeader>
                    </Card>
                  </Link>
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
