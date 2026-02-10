"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCases } from "@/data/use-cases";
import { getUseCaseIcon } from "@/lib/icons";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function UseCasesGrid() {
  return (
    <section className="py-20 md:py-32">
      <Container>
        <SectionHeading
          badge="Industries"
          title="Built for Your Industry"
          subtitle="Whether you're in healthcare, legal, real estate, or insurance, our AI adapts to your specific needs."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {useCases.map((useCase) => {
            const Icon = getUseCaseIcon(useCase.iconName);
            return (
              <motion.div key={useCase.id} variants={staggerItem}>
                <Link href={`/use-cases/${useCase.slug}`}>
                  <Card className="group h-full hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-4">
                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                          <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <Badge variant="secondary" className="w-fit mb-2">
                        {useCase.industry}
                      </Badge>
                      <CardTitle className="group-hover:text-primary transition-colors">
                        {useCase.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {useCase.shortDescription}
                      </CardDescription>

                      {/* Stats preview */}
                      <div className="mt-4 pt-4 border-t border-border flex gap-4">
                        {useCase.stats.slice(0, 2).map((stat, index) => (
                          <div key={index} className="text-center">
                            <div className="text-lg font-bold text-primary">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/use-cases"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
          >
            Explore all industries
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
