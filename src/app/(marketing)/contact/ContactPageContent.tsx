"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/shared/ContactForm";
import { CalendarEmbed } from "@/components/shared/CalendarEmbed";
import { SITE_CONFIG } from "@/lib/constants";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/animations";

const contactMethods = [
  {
    icon: Phone,
    title: "Speak with AI",
    description: "Call and experience our AI voice agent firsthand",
    value: SITE_CONFIG.contact.phone,
    href: `tel:${SITE_CONFIG.contact.phone}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "We'll respond within 24 hours",
    value: SITE_CONFIG.contact.email,
    href: `mailto:${SITE_CONFIG.contact.email}`,
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Our headquarters",
    value: SITE_CONFIG.contact.location,
    href: null,
  },
];

export function ContactPageContent() {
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
              Get in Touch
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-[#48cae4] via-[#0077b6] to-[#0096c7] bg-clip-text text-transparent">
                Talk
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Ready to transform your phone operations? Book a demo, send us a
              message, or call and speak with our AI agent.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Contact Methods */}
      <section className="py-12">
        <Container>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <motion.div key={index} variants={staggerItem}>
                  {method.href ? (
                    <a href={method.href}>
                      <Card className="h-full hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group">
                        <CardContent className="p-6 text-center">
                          <div className="inline-flex mb-4 h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 items-center justify-center group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                            <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                          </div>
                          <h3 className="font-semibold mb-1">{method.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {method.description}
                          </p>
                          <p className="text-primary font-medium">
                            {method.value}
                          </p>
                        </CardContent>
                      </Card>
                    </a>
                  ) : (
                    <Card className="h-full">
                      <CardContent className="p-6 text-center">
                        <div className="inline-flex mb-4 h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 items-center justify-center">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="font-semibold mb-1">{method.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {method.description}
                        </p>
                        <p className="text-foreground font-medium">
                          {method.value}
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>

            {/* Calendar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden">
                <CardHeader>
                  <CardTitle>Book a Demo</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Schedule a personalized demo with our team
                  </p>
                </CardHeader>
                <CardContent className="p-0">
                  <CalendarEmbed />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}
