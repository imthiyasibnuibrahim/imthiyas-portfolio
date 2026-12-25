"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  Car,
  CheckCircle2,
  Code2,
  Frame,
  Github,
  Globe,
  Heart,
  Instagram,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
  Rocket,
  Twitter,
  Wand2,
} from "lucide-react";

const SMOOTHSCROLL_FEATURES = [
  {
    title: "Digital Wedding Invites",
    description:
      "Custom event timelines, love stories, countdowns, and Google Maps venue routing.",
    icon: <Heart className="w-5 h-5" />,
  },
  {
    title: "Interactive Portfolios",
    description:
      "Fast React personal sites for creators and developers with custom domains.",
    icon: <Code2 className="w-5 h-5" />,
  },
  {
    title: "Smart RSVP & Lead Flow",
    description:
      "Live guest response tracking with automated WhatsApp and email capture.",
    icon: <CheckCircle2 className="w-5 h-5" />,
  },
  {
    title: "Vercel CI/CD & Domains",
    description:
      "Zero generic templates—shipped via GitHub-to-Vercel with custom .in/.com SSL.",
    icon: <Rocket className="w-5 h-5" />,
  },
];

const SMOOTHSCROLL_STACK = [
  "React 19",
  "Vite",
  "Tailwind CSS v4",
  "Framer Motion",
  "Vercel",
  "GitHub CI/CD",
];

const FRAME_WONDERS_FEATURES = [
  {
    title: "Custom & Portrait Frames",
    description:
      "Personalized photo frames and certificate holders in minimalist white-and-gold or dark finishes.",
    icon: <Frame className="w-5 h-5" />,
  },
  {
    title: "Shadowboxes & Car Displays",
    description:
      "Layered travel collages (maps, tickets, keepsakes) and wall-mounted showcases for scale-model cars.",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    title: "Free AI Photo Restoration",
    description:
      "AI-assisted layout design with complimentary basic photo restoration bundled with every frame order.",
    icon: <Wand2 className="w-5 h-5" />,
  },
  {
    title: "6-Color Studio Printing",
    description:
      "Transparent Good-Better-Best tiers paired with sharp in-house Canon PIXMA G670 six-color output.",
    icon: <Printer className="w-5 h-5" />,
  },
];

const FRAME_WONDERS_TAGS = [
  "Custom Framing",
  "Shadowboxes",
  "Scale-Model Displays",
  "AI Photo Restoration",
  "6-Color Print",
  "Good-Better-Best Tiers",
];

export default function StartupSmoothScroll() {
  return (
    <section
      id="startup"
      className="py-24 relative bg-background border-t border-white/5 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-sky-500/10 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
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
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            Founder &amp; Builder · Active Ventures
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My Startups —{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500">
              SmoothScroll
            </span>{" "}
            &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500">
              Frame Wonders
            </span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            Building custom-coded web experiences and story-driven custom
            framing displays for digital and physical brands.
          </p>
        </motion.div>

        <div className="space-y-12">
          {/* Card 1: SmoothScroll */}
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
                  <div className="w-12 h-12 rounded-2xl bg-[#faf8f4] p-1 flex items-center justify-center shadow-lg shadow-sky-500/20 overflow-hidden shrink-0">
                    <Image
                      src="/logos/smoothscroll.jpg"
                      alt="SmoothScroll logo"
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-sky-400">
                      SmoothScroll
                    </h3>
                    <p className="text-foreground/50 text-sm font-medium">
                      Web Development Studio
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  Live &amp; Accepting Clients
                </span>
              </div>

              <p className="text-foreground/80 text-lg leading-relaxed mb-8">
                Founded to replace static paper invites and generic templates
                with fast, custom-coded web experiences—shipping 7+ live wedding
                invitations and interactive React portfolios with Smart RSVPs
                and custom domains.
              </p>

              {/* Minimal 2x2 Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {SMOOTHSCROLL_FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-sky-400">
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

              {/* Technology Stack */}
              <div className="mb-10">
                <h4 className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-4">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {SMOOTHSCROLL_STACK.map((tech, idx) => (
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
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-500/25 text-white font-semibold transition-colors"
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
                  <Instagram className="w-4 h-4 text-sky-400" />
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
                  <Mail className="w-4 h-4 text-sky-400" />
                  Contact
                </a>
              </div>
            </div>

            {/* Visual Side (Minimal Sky Blue Mobile Mockup) */}
            <div className="w-full lg:w-2/5 relative min-h-[400px] lg:min-h-full bg-[#050505] border-t lg:border-t-0 lg:border-l border-white/5 overflow-hidden flex items-center justify-center p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-blue-500/5 to-transparent z-0" />

              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-[280px] aspect-[1/2] rounded-[2.5rem] border-[6px] border-white/10 bg-background shadow-2xl overflow-hidden flex flex-col"
              >
                {/* App Header */}
                <div className="h-16 border-b border-white/10 flex items-center justify-between px-5 bg-white/5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#faf8f4] p-0.5 overflow-hidden flex items-center justify-center shrink-0">
                      <Image
                        src="/logos/smoothscroll.jpg"
                        alt="SmoothScroll logo"
                        width={36}
                        height={36}
                        className="w-full h-full object-contain"
                      />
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
                  <div className="px-2 py-1 rounded-full bg-sky-500/15 border border-sky-400/25 text-[10px] font-semibold text-sky-300">
                    LIVE
                  </div>
                </div>

                {/* Mobile Canvas */}
                <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden p-4 flex flex-col gap-3">
                  <div className="rounded-2xl border border-sky-500/25 bg-gradient-to-br from-sky-500/15 to-blue-500/10 p-3.5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                        Wedding Invite
                      </span>
                      <Heart className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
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

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <Calendar className="w-4 h-4 text-sky-400 mb-2" />
                      <p className="text-[11px] font-bold text-foreground mb-0.5">
                        Smart RSVP
                      </p>
                      <p className="text-[10px] text-sky-300">Live Sync</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <MapPin className="w-4 h-4 text-cyan-400 mb-2" />
                      <p className="text-[11px] font-bold text-foreground mb-0.5">
                        Maps Route
                      </p>
                      <p className="text-[10px] text-foreground/50">
                        1-Tap Venue
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-3.5 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Globe className="w-3.5 h-3.5 text-sky-400" />
                        <span className="text-[11px] font-bold text-foreground">
                          Custom .in / .com
                        </span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-sky-400" />
                    </div>
                    <p className="text-[10px] text-foreground/65 leading-relaxed">
                      7+ live invites &amp; React portfolios shipped on Vercel.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Card 2: Frame Wonders */}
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
                  <div className="w-12 h-12 rounded-2xl bg-[#243040] flex items-center justify-center shadow-lg shadow-amber-500/20 overflow-hidden shrink-0">
                    <Image
                      src="/logos/frame-wonders.jpg"
                      alt="Frame Wonders logo"
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-amber-300">
                      Frame Wonders
                    </h3>
                    <p className="text-foreground/50 text-sm font-medium">
                      Custom Framing &amp; Gifting · Sanu Weddings &amp; Media
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300 text-xs font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  33+ Yrs Studio Heritage
                </span>
              </div>

              <p className="text-foreground/80 text-lg leading-relaxed mb-8">
                A custom framing and personalized gifting brand under Sanu
                Weddings &amp; Media in Parappur, Kottakkal (serving Malappuram
                &amp; Palakkad). Combining minimalist design with 33+ years of
                family studio craft, it turns portraits, travel keepsakes, and
                collectible scale-model cars into bespoke wall displays.
              </p>

              {/* Minimal 2x2 Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {FRAME_WONDERS_FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-amber-400">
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

              {/* Craft & Offerings Tags */}
              <div className="mb-10">
                <h4 className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-4">
                  Offerings &amp; Craft
                </h4>
                <div className="flex flex-wrap gap-2">
                  {FRAME_WONDERS_TAGS.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-foreground/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action CTA */}
              <div className="flex flex-wrap gap-3 mt-auto">
                <a
                  href="https://wa.me/919645300085?text=Hi%20Frame%20Wonders!%20I%20would%20like%20to%20inquire%20about%20a%20custom%20frame%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-amber-400 hover:bg-amber-300 shadow-lg shadow-amber-500/20 text-black font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </div>

            {/* Visual Side (Minimalist Dark & Gold Preview) */}
            <div className="w-full lg:w-2/5 relative min-h-[400px] lg:min-h-full bg-[#050505] border-t lg:border-t-0 lg:border-l border-white/5 overflow-hidden flex items-center justify-center p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-transparent z-0" />

              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-[280px] aspect-[1/2] rounded-[2.5rem] border-[6px] border-white/10 bg-background shadow-2xl overflow-hidden flex flex-col"
              >
                {/* Header */}
                <div className="h-16 border-b border-white/10 flex items-center justify-between px-5 bg-white/5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#243040] overflow-hidden flex items-center justify-center shrink-0">
                      <Image
                        src="/logos/frame-wonders.jpg"
                        alt="Frame Wonders logo"
                        width={36}
                        height={36}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground leading-none">
                        Frame Wonders
                      </p>
                      <p className="text-[10px] text-foreground/50 mt-0.5">
                        Sanu Weddings &amp; Media
                      </p>
                    </div>
                  </div>
                  <div className="px-2 py-1 rounded-full bg-amber-500/15 border border-amber-400/25 text-[10px] font-semibold text-amber-300">
                    GOLD
                  </div>
                </div>

                {/* Display Canvas */}
                <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden p-4 flex flex-col gap-3">
                  {/* Minimalist Frame Preview */}
                  <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/10 to-yellow-500/5 p-3.5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                        Bespoke Display
                      </span>
                      <Award className="w-3.5 h-3.5 text-amber-300" />
                    </div>
                    <p className="text-sm font-bold text-foreground mb-1">
                      Minimalist Wall Art
                    </p>
                    <p className="text-[11px] text-foreground/60 mb-3">
                      Portraits · Travel Shadowboxes
                    </p>
                    <div className="grid grid-cols-3 gap-1.5 text-center">
                      <div className="rounded-lg bg-black/40 border border-white/10 py-1.5">
                        <p className="text-[10px] font-bold text-foreground">
                          Good
                        </p>
                      </div>
                      <div className="rounded-lg bg-amber-500/15 border border-amber-400/30 py-1.5">
                        <p className="text-[10px] font-bold text-amber-300">
                          Better
                        </p>
                      </div>
                      <div className="rounded-lg bg-black/40 border border-white/10 py-1.5">
                        <p className="text-[10px] font-bold text-foreground">
                          Best
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* AI Restore & Collector Cars */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <Wand2 className="w-4 h-4 text-amber-300 mb-2" />
                      <p className="text-[11px] font-bold text-foreground mb-0.5">
                        AI Restore
                      </p>
                      <p className="text-[10px] text-emerald-400">
                        Free w/ Frame
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <Car className="w-4 h-4 text-amber-300 mb-2" />
                      <p className="text-[11px] font-bold text-foreground mb-0.5">
                        Model Cars
                      </p>
                      <p className="text-[10px] text-foreground/50">
                        Wall Cases
                      </p>
                    </div>
                  </div>

                  {/* Studio Heritage Footer */}
                  <div className="mt-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-3.5 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Printer className="w-3.5 h-3.5 text-amber-300" />
                        <span className="text-[11px] font-bold text-foreground">
                          Canon G670 · 6-Color
                        </span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-amber-400" />
                    </div>
                    <p className="text-[10px] text-foreground/65 leading-relaxed">
                      Parappur, Kottakkal · Malappuram &amp; Palakkad.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
