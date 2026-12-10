"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Code2,
  Github,
  Globe,
  Heart,
  Instagram,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Twitter,
} from "lucide-react";

const FEATURES = [
  {
    title: "Digital Wedding Invitations",
    description:
      'Multi-day event timelines, "How We Met" love stories, Google Maps venue routing, photo galleries, live countdowns, music, and AI welcome videos.',
    icon: <Heart className="w-5 h-5" />,
  },
  {
    title: "Interactive Portfolios",
    description:
      "React-powered personal websites for developers, creators, and professionals with high Lighthouse performance, SEO readiness, and custom domains.",
    icon: <Code2 className="w-5 h-5" />,
  },
  {
    title: "Smart RSVP & Client Flow",
    description:
      "Guest response tracking dashboards paired with automated WhatsApp package routing and FormSubmit email lead capture (thesmoothscroll@gmail.com).",
    icon: <CheckCircle2 className="w-5 h-5" />,
  },
  {
    title: "GitHub-to-Vercel CI/CD",
    description:
      "Zero generic templates. Every project ships through an automated GitHub-to-Vercel production pipeline with custom .in/.com domains and SSL.",
    icon: <Rocket className="w-5 h-5" />,
  },
];

const DELIVERED_WORK = [
  {
    name: "Anjali & Siddharth",
    detail: "Cinematic Wedding Invite · RSVP & Maps",
  },
  {
    name: "Farhaan & Fathima",
    detail: "Malabar & Mumbai Wedding Experience",
  },
  {
    name: "Aysha & Zayan",
    detail: "Scroll-Animated Schedule & Gallery",
  },
  {
    name: "Anjali & Rohan",
    detail: "Responsive Digital Wedding Card",
  },
  {
    name: "Rehan & Mira",
    detail: "Custom Digital Wedding Card",
  },
  {
    name: "Sagar (Jacky) & Imthiyas",
    detail: "Interactive React Portfolios",
  },
];

const TECH_STACK = [
  "React 19",
  "Vite",
  "Tailwind CSS v4",
  "Framer Motion",
  "Lucide Icons",
  "Vercel",
  "GitHub CI/CD",
  "FormSubmit",
];

export default function StartupSmoothScroll() {
  return (
    <section
      id="startup"
      className="py-24 relative bg-background border-t border-white/5 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-rose-500/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            Founder &amp; Lead Developer · Live &amp; Accepting Clients
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My Startup —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-fuchsia-400 to-amber-400">
              SmoothScroll
            </span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            A modern web development studio crafting cinematic digital wedding
            invitations, high-performance interactive portfolios, and smart RSVP
            experiences—with zero generic templates.
          </p>
        </motion.div>

        {/* CampusNav-style Split Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full rounded-[2.5rem] bg-white/[0.02] border border-white/10 backdrop-blur-xl overflow-hidden flex flex-col lg:flex-row group relative"
        >
          {/* Content Side */}
          <div className="w-full lg:w-3/5 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-500/20 text-white shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">SmoothScroll</h3>
                  <p className="text-foreground/50 text-sm font-medium">
                    Web Development Studio · Founder &amp; Lead Developer
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live &amp; Accepting Clients
              </span>
            </div>

            <p className="text-foreground/80 text-lg leading-relaxed mb-8">
              SmoothScroll was founded with a simple goal: to replace static
              paper invites and generic cookie-cutter templates with fast,
              cinematic, custom-coded web experiences. We combine modern
              frontend engineering with practical tools like Smart RSVP
              dashboards, interactive event timelines, Google Maps routing, and
              custom <code className="text-rose-300 text-base">.in</code>/
              <code className="text-rose-300 text-base">.com</code> domains at
              accessible, transparent pricing.
            </p>

            {/* 2x2 Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {FEATURES.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-rose-400">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-foreground/60 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Impact & Live Work Delivered */}
            <div className="mb-8">
              <h4 className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-4">
                Impact &amp; Live Work Delivered
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {DELIVERED_WORK.map((work, idx) => (
                  <div
                    key={idx}
                    className="px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col"
                  >
                    <span className="text-xs font-bold text-foreground">
                      {work.name}
                    </span>
                    <span className="text-[11px] text-foreground/55">
                      {work.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Stack */}
            <div className="mb-10">
              <h4 className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-4">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap gap-3 mt-auto">
              <a
                href="https://github.com/imthiyasibnuibrahim/smooth-scroll"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-600 shadow-lg shadow-rose-500/25 text-white font-semibold transition-colors"
              >
                <Github className="w-5 h-5" />
                GitHub Repository
              </a>
              <a
                href="https://www.instagram.com/smooth__scroll?stkn=M2NjNmQ0ZXBqdTVv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/10"
              >
                <Instagram className="w-4 h-4 text-rose-400" />
                Instagram
              </a>
              <a
                href="https://x.com/smoothscroll0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/10"
              >
                <Twitter className="w-4 h-4 text-sky-400" />
                X / Twitter
              </a>
              <a
                href="mailto:thesmoothscroll@gmail.com"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/5 text-foreground/80 font-semibold hover:bg-white/10 hover:text-white transition-colors border border-white/10"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                Contact Studio
              </a>
            </div>
          </div>

          {/* Visual Side (Mobile Experience Mockup matching CampusNav / TravelGuard) */}
          <div className="w-full lg:w-2/5 relative min-h-[420px] lg:min-h-full bg-[#050505] border-t lg:border-t-0 lg:border-l border-white/5 overflow-hidden flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 via-fuchsia-500/5 to-transparent z-0" />

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 w-full max-w-[280px] aspect-[1/2] rounded-[2.5rem] border-[6px] border-white/10 bg-background shadow-2xl overflow-hidden flex flex-col"
            >
              {/* App Header */}
              <div className="h-16 border-b border-white/10 flex items-center justify-between px-5 bg-white/5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-rose-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground leading-none">
                      SmoothScroll
                    </p>
                    <p className="text-[10px] text-foreground/50 mt-0.5">
                      Custom Web Studio
                    </p>
                  </div>
                </div>
                <div className="px-2 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/20 text-[10px] font-semibold text-emerald-300">
                  LIVE
                </div>
              </div>

              {/* Mobile Canvas */}
              <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden p-4 flex flex-col gap-3">
                {/* Cinematic Invite Preview Card */}
                <div className="rounded-2xl border border-rose-500/25 bg-gradient-to-br from-rose-500/15 to-amber-500/10 p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-rose-300">
                      Wedding Invite
                    </span>
                    <Heart className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                  </div>
                  <p className="text-sm font-bold text-foreground mb-1">
                    Anjali &amp; Siddharth
                  </p>
                  <p className="text-[11px] text-foreground/60 mb-3">
                    Save the Date · Event Timeline
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 text-center">
                    <div className="rounded-lg bg-black/40 border border-white/10 py-1.5">
                      <p className="text-xs font-bold text-foreground">14</p>
                      <p className="text-[9px] text-foreground/50">Days</p>
                    </div>
                    <div className="rounded-lg bg-black/40 border border-white/10 py-1.5">
                      <p className="text-xs font-bold text-foreground">08</p>
                      <p className="text-[9px] text-foreground/50">Hrs</p>
                    </div>
                    <div className="rounded-lg bg-black/40 border border-white/10 py-1.5">
                      <p className="text-xs font-bold text-foreground">42</p>
                      <p className="text-[9px] text-foreground/50">Min</p>
                    </div>
                  </div>
                </div>

                {/* Smart RSVP & Venue Map Modules */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <Calendar className="w-4 h-4 text-amber-400 mb-2" />
                    <p className="text-[11px] font-bold text-foreground mb-0.5">
                      Smart RSVP
                    </p>
                    <p className="text-[10px] text-emerald-400">
                      Live Guest Sync
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <MapPin className="w-4 h-4 text-rose-400 mb-2" />
                    <p className="text-[11px] font-bold text-foreground mb-0.5">
                      Maps Route
                    </p>
                    <p className="text-[10px] text-foreground/50">
                      1-Tap Venue
                    </p>
                  </div>
                </div>

                {/* Portfolio & CI/CD Floating Glass Card */}
                <div className="mt-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-[11px] font-bold text-foreground">
                        Custom .in / .com
                      </span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <p className="text-[10px] text-foreground/65 leading-relaxed">
                    7+ live wedding invites &amp; React portfolios shipped on
                    Vercel.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
