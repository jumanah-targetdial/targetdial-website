"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Youtube,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { Container } from "./Container";
import { SITE_CONFIG, FOOTER_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Top Wave Decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-card" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      {/* Main Content */}
      <Container className="relative z-10 py-16 md:py-24">
        {/* Top Section - Newsletter/CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 pb-16 border-b border-border"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-primary">Get Started Today</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Ready to Transform Your
                <span className="gradient-text block">Customer Communication?</span>
              </h3>
              <p className="text-muted-foreground">
                Join hundreds of businesses using AI to never miss another call.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 md:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Book a Demo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${SITE_CONFIG.contact.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all"
              >
                <Phone className="h-4 w-4" />
                Speak with AI
              </a>
            </div>
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <Image
                src="/images/logo.png"
                alt="Target Dial"
                width={48}
                height={48}
                className="h-12 w-12 group-hover:scale-105 transition-transform"
              />
              <div>
                <span className="text-xl font-bold block">
                  Target<span className="text-primary">Dial</span>
                </span>
                <span className="text-xs text-muted-foreground">AI Voice Agents</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs leading-relaxed">
              Voice-first AI automation agency building intelligent voice agents
              that handle your calls 24/7, so you never miss an opportunity.
            </p>

            {/* Social Links */}
            <div className="flex gap-2">
              {[
                { icon: Linkedin, href: SITE_CONFIG.links.linkedin, label: "LinkedIn" },
                { icon: Youtube, href: SITE_CONFIG.links.youtube, label: "YouTube" },
                { icon: ExternalLink, href: SITE_CONFIG.links.skool, label: "Community" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-background border border-border hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all group"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold mb-6 text-sm uppercase tracking-wider text-muted-foreground">
              Company
            </h3>
            <ul className="space-y-4">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/80 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold mb-6 text-sm uppercase tracking-wider text-muted-foreground">
              Industries
            </h3>
            <ul className="space-y-4">
              {FOOTER_LINKS.industries.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/80 hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-semibold mb-6 text-sm uppercase tracking-wider text-muted-foreground">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${SITE_CONFIG.contact.phone}`}
                  className="flex items-center gap-4 p-3 rounded-xl bg-background border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">Call or Text</span>
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">
                      {SITE_CONFIG.contact.phone}
                    </span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-4 p-3 rounded-xl bg-background border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground block">Email</span>
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">
                      {SITE_CONFIG.contact.email}
                    </span>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-4 p-3 rounded-xl bg-background border border-border">
                <div className="p-2 rounded-lg bg-muted/50 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block">Location</span>
                  <span className="text-sm">{SITE_CONFIG.contact.location}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Target Dial. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {FOOTER_LINKS.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
