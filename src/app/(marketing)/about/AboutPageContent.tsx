"use client";

import { motion } from "framer-motion";
import { ArrowRight, Linkedin, Youtube, ExternalLink, Target, Zap, Heart, Users } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/constants";
import { staggerContainer, staggerItem, fadeUp } from "@/lib/animations";
import { CTASection } from "@/components/sections/CTASection";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description: "We measure success by your success. Our AI agents are designed to deliver measurable ROI from day one.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "From first call to live AI agent in under an hour. We believe speed creates competitive advantage.",
  },
  {
    icon: Heart,
    title: "Human-Centric",
    description: "AI should enhance human connection, not replace it. Our agents handle the routine so your team can focus on relationships.",
  },
  {
    icon: Users,
    title: "Partner Focused",
    description: "We're not just a vendor. We're a partner invested in your long-term success and growth.",
  },
];

export function AboutPageContent() {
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
              About Us
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Pioneering the Future of{" "}
              <span className="bg-gradient-to-r from-[#48cae4] via-[#0077b6] to-[#0096c7] bg-clip-text text-transparent">
                Voice AI
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Target Dial is a voice-first AI automation agency building the next
              generation of intelligent voice agents for businesses.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-24 bg-card/30">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe every business deserves access to world-class phone
                automation. No more missed calls. No more lost leads. No more
                expensive staff just to answer the phone.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our mission is to make AI voice technology accessible, affordable,
                and effective for businesses of all sizes. We&apos;re not just building
                AI agents — we&apos;re transforming how businesses communicate.
              </p>
              <p className="text-lg text-muted-foreground">
                Based in Montreal, Canada, we serve clients across North America
                with 24/7 AI voice solutions that actually work.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary to-secondary p-1">
                <div className="h-full w-full rounded-3xl bg-card flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-[#48cae4] to-[#0096c7] bg-clip-text text-transparent mb-4">
                      TD
                    </div>
                    <p className="text-muted-foreground">
                      Montreal, Canada
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl -z-10" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Founder */}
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
              Meet the Founder
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Card className="overflow-hidden">
              <CardContent className="p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  {/* Photo placeholder */}
                  <div className="shrink-0">
                    <div className="h-40 w-40 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold text-white">
                      KH
                    </div>
                  </div>

                  {/* Bio */}
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Kevin Hogan</h3>
                    <p className="text-primary font-medium mb-4">
                      Founder & CEO
                    </p>
                    <p className="text-muted-foreground mb-6">
                      Kevin is a voice AI pioneer and automation expert who has helped
                      hundreds of businesses transform their phone operations. With a
                      passion for no-code solutions and practical AI applications,
                      he founded Target Dial to make enterprise-grade voice AI
                      accessible to every business.
                    </p>

                    {/* Social links */}
                    <div className="flex gap-3">
                      <a
                        href={SITE_CONFIG.links.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <Linkedin className="h-5 w-5" />
                      </a>
                      <a
                        href={SITE_CONFIG.links.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <Youtube className="h-5 w-5" />
                      </a>
                      <a
                        href={SITE_CONFIG.links.skool}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-card/30">
        <Container>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Target Dial.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div key={index} variants={staggerItem}>
                  <Card className="h-full hover:border-primary/50 transition-colors">
                    <CardContent className="p-8">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      {/* Community */}
      <section className="py-16 md:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <Badge variant="gradient" className="mb-6">
              Community
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join No Code Nation
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Connect with thousands of entrepreneurs and automation enthusiasts
              in our free community. Learn, share, and grow together.
            </p>
            <Button asChild variant="gradient" size="lg">
              <a
                href={SITE_CONFIG.links.skool}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join the Community
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </motion.div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
