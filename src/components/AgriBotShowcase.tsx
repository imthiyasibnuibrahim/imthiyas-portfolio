"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  FlaskConical,
  Landmark,
  Layers,
  Leaf,
  MapPin,
  Server,
  Smartphone,
  Sprout,
  WifiOff,
} from "lucide-react";

interface AgriBotShowcaseProps {
  variant?: "compact" | "full";
}

const CORE_HIGHLIGHTS = [
  {
    title: "Offline-First PWA",
    description:
      "Custom Service Worker caching and IndexedDB sync queue keep field scans, task completions, and machinery requests working on 2G or offline.",
    icon: <WifiOff className="w-5 h-5" />,
  },
  {
    title: "10 km Geospatial Grid",
    description:
      "MongoDB 2dsphere $geoNear aggregation discovers nearby farmers, harvest clusters, and rentable tractors, drones, and harvesters within 10 km.",
    icon: <MapPin className="w-5 h-5" />,
  },
  {
    title: "4-Agent FastAPI Service",
    description:
      "Specialized AI agents handle Soil Report Parsing, Random Forest Crop Prediction, 38-class Leaf Disease Detection, and Subsidy RAG.",
    icon: <Bot className="w-5 h-5" />,
  },
  {
    title: "90-Day Lifecycle Engine",
    description:
      "Generates a 6-stage, 90-day crop task schedule that dynamically postpones irrigation when heavy rainfall is forecast.",
    icon: <CalendarClock className="w-5 h-5" />,
  },
];

const TECH_STACK = [
  "React 19",
  "Vite 8",
  "Tailwind CSS v4",
  "PWA / Service Workers",
  "IndexedDB",
  "Node.js",
  "Express 5",
  "MongoDB (2dsphere)",
  "Python",
  "FastAPI",
  "Scikit-learn",
  "Docker Compose",
];

const ARCHITECTURE_TIERS = [
  {
    tier: "01 · Client Layer",
    title: "Offline-First PWA (/frontend)",
    icon: <Smartphone className="w-5 h-5" />,
    accent: "text-lime-400 bg-lime-500/10 border-lime-500/20",
    points: [
      "Built with React 19, Vite 8, Tailwind CSS v4, and Lucide React.",
      "Custom Service Worker (sw.js) app-shell caching + IndexedDB (idb in db.js) queue for offline task completions, leaf scans, and machinery requests.",
      "Clean botanical mobile UI with 5 views: Home, 10 km Grid, AgriBot Chat, 90-Day Schedule, and Offline Sync Hub plus a machinery booking drawer.",
    ],
  },
  {
    tier: "02 · Backend Layer",
    title: "API Gateway & Geospatial Engine (/backend)",
    icon: <Server className="w-5 h-5" />,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    points: [
      "Built with Node.js, Express 5, Mongoose, JWT, and Multer.",
      "MongoDB 2dsphere indexes & $geoNear queries across Farm, MachineryListing, and CommunityGroup models for 10 km radius discovery.",
      "6-stage 90-day crop lifecycle engine (lifecycleEngine.js) + chat intent classification routing requests to FastAPI agents.",
    ],
  },
  {
    tier: "03 · AI Microservice Layer",
    title: "4 Specialized Agents (/ai-service)",
    icon: <Cpu className="w-5 h-5" />,
    accent: "text-teal-400 bg-teal-500/10 border-teal-500/20",
    points: [
      "Built with Python FastAPI, Pydantic, Scikit-learn, NumPy, Pandas, and Pillow.",
      "Independent microservice endpoints for structured soil parsing, ML crop prediction, leaf image diagnostics, and grounded policy Q&A.",
      "Containerized 3-tier monorepo orchestrated via Dockerfiles and docker-compose.yml.",
    ],
  },
];

const AI_AGENTS = [
  {
    agent: "Agent 1",
    title: "Soil Report Parser",
    file: "agent1_soil_parser.py",
    icon: <FlaskConical className="w-5 h-5" />,
    description:
      "Extracts N, P, K, pH, Organic Carbon, and EC into a structured JSON schema, flags missing or out-of-range readings, suggests corrective soil treatments, and prompts for farmer confirmation.",
  },
  {
    agent: "Agent 2",
    title: "ML Crop Predictor",
    file: "agent2_crop_predictor.py",
    icon: <Sprout className="w-5 h-5" />,
    description:
      "Runs a 22-crop RandomForestClassifier with GPS-linked climate and soil parameters to return ranked crop recommendations, NPK fertilizer schedules (basal + top-dressing), irrigation timelines, and factor explanations.",
  },
  {
    agent: "Agent 3",
    title: "Plant Disease Detector",
    file: "agent3_disease_detector.py",
    icon: <Leaf className="w-5 h-5" />,
    description:
      "Analyzes uploaded leaf images against a 38-class PlantVillage taxonomy and treatment knowledge base, returning disease predictions, severity, chemical dosages, and organic remedies.",
  },
  {
    agent: "Agent 4",
    title: "Finance & Subsidy RAG Agent",
    file: "agent4_subsidy_rag.py",
    icon: <Landmark className="w-5 h-5" />,
    description:
      "Answers queries on PM-KISAN, PMFBY, PM-KUSUM, SMAM, PDMC, KCC, and AIF using a strict 0.28 similarity-threshold gate that declines ungrounded questions and cites document title, section, and page number.",
  },
];

const COMPLETED_MILESTONES = [
  "3-tier monorepo architecture (frontend, backend, ai-service) with Dockerfiles and docker-compose.yml.",
  "Mobile-first PWA UI, Service Worker caching, and IndexedDB offline sync simulator.",
  "FastAPI endpoints for all 4 AI agents, Express $geoNear 10 km grid APIs, and 90-day lifecycle scheduler.",
];

const UPCOMING_MILESTONES = [
  "Live OCR + LLM integration for arbitrary PDF/photo lab reports and real-time ISRIC SoilGrids, NASA POWER, and OpenWeatherMap feeds.",
  "Quantized TFLite MobileNetV2 inference and live ChromaDB vector embeddings over full agricultural policy PDFs.",
  "AWS S3 multipart media storage and interactive Leaflet map tile caching for offline rural use.",
];

export default function AgriBotShowcase({
  variant = "compact",
}: AgriBotShowcaseProps) {
  const isFull = variant === "full";

  const content = (
    <>
      {isFull && (
        <div className="mb-8">
          <Link
            href="/#engineering"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/60 hover:text-lime-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
        </div>
      )}

      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/20 text-lime-400 text-sm font-semibold mb-6">
          <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
          Coming Soon · In Development (v2.0 Prototype)
        </div>
        {isFull ? (
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Upcoming{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-400">
              Projects
            </span>
          </h1>
        ) : (
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            <Link
              href="/coming-projects"
              className="inline-flex items-center gap-3 group hover:opacity-90 transition-opacity"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-400">
                Upcoming
              </span>
              <ArrowRight className="w-6 h-6 text-lime-400 group-hover:translate-x-1 transition-transform" />
            </Link>
          </h3>
        )}
        <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
          An inside look at what I&apos;m actively engineering next—combining
          multi-agent AI systems, offline-first PWAs, and geospatial
          infrastructure.
        </p>
      </motion.div>

      {/* CampusNav-Style Split Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full rounded-[2.5rem] bg-white/[0.02] border border-white/10 backdrop-blur-xl overflow-hidden flex flex-col lg:flex-row group relative"
        >
          {/* Left Content */}
          <div className="w-full lg:w-3/5 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-lime-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-lime-500/20 text-white shrink-0">
                  <Sprout className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold">AgriBot</h3>
                  <p className="text-foreground/50 text-sm font-medium">
                    AI Farming Assistant &amp; Community Grid
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
                <Clock className="w-3.5 h-3.5" />
                Coming Soon · v2.0 Prototype
              </span>
            </div>

            <p className="text-foreground/80 text-lg leading-relaxed mb-8">
              Built for low-connectivity rural farms, AgriBot unifies soil
              report parsing, ML crop &amp; fertilizer prediction, leaf disease
              diagnostics, and citation-backed government subsidy Q&amp;A in one
              mobile-first PWA—paired with a 10 km geospatial machinery-sharing
              network.
            </p>

            {/* 2x2 Feature Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {CORE_HIGHLIGHTS.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-lime-400">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-foreground mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-foreground/60 leading-relaxed">
                      {item.description}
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

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-auto">
              {!isFull ? (
                <Link
                  href="/coming-projects"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime-500 hover:bg-lime-400 text-black font-semibold transition-colors shadow-lg shadow-lime-500/20"
                >
                  View Full Case Study &amp; Roadmap
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <a
                  href="#roadmap"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-lime-500 hover:bg-lime-400 text-black font-semibold transition-colors shadow-lg shadow-lime-500/20"
                >
                  <Layers className="w-5 h-5" />
                  Explore Architecture &amp; Roadmap
                </a>
              )}
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/10"
              >
                Request Early Demo
              </Link>
            </div>
          </div>

          {/* Visual Side (Botanical Mobile PWA Mockup) */}
          <div className="w-full lg:w-2/5 relative min-h-[420px] lg:min-h-full bg-[#050505] border-t lg:border-t-0 lg:border-l border-white/5 overflow-hidden flex items-center justify-center p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 via-emerald-500/5 to-transparent z-0" />

            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 w-full max-w-[280px] aspect-[1/2] rounded-[2.5rem] border-[6px] border-white/10 bg-background shadow-2xl overflow-hidden flex flex-col"
            >
              {/* App Header */}
              <div className="h-16 border-b border-white/10 flex items-center justify-between px-5 bg-white/5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-lime-500/20 flex items-center justify-center">
                    <Sprout className="w-4 h-4 text-lime-400" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground leading-none">
                      AgriBot PWA
                    </p>
                    <p className="text-[10px] text-foreground/50 mt-0.5">
                      4-Agent Advisory
                    </p>
                  </div>
                </div>
                <div className="px-2 py-1 rounded-full bg-lime-500/15 border border-lime-400/20 text-[10px] font-semibold text-lime-300">
                  OFFLINE OK
                </div>
              </div>

              {/* Mobile UI Body */}
              <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden p-4 flex flex-col gap-3">
                {/* Soil & Crop Prediction Card */}
                <div className="rounded-2xl border border-lime-500/25 bg-lime-500/10 p-3.5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-lime-300">
                      Soil &amp; Crop AI
                    </span>
                    <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                  </div>
                  <p className="text-sm font-bold text-foreground mb-1">
                    NPK Parsed · pH 6.4
                  </p>
                  <p className="text-[11px] text-foreground/65 mb-2.5">
                    Top Match: Paddy · 90-Day Plan Ready
                  </p>
                  <div className="flex items-center gap-1.5 text-[10px] text-lime-300 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Subsidy RAG Verified (0.28 Gate)
                  </div>
                </div>

                {/* 10 km Grid & Leaf Scan */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <MapPin className="w-4 h-4 text-emerald-400 mb-2" />
                    <p className="text-[11px] font-bold text-foreground mb-0.5">
                      10 km Grid
                    </p>
                    <p className="text-[10px] text-emerald-400">
                      Tractor · Drone
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <Leaf className="w-4 h-4 text-lime-400 mb-2" />
                    <p className="text-[11px] font-bold text-foreground mb-0.5">
                      Leaf Scan
                    </p>
                    <p className="text-[10px] text-foreground/55">
                      38-Class Model
                    </p>
                  </div>
                </div>

                {/* IndexedDB Sync Queue Card */}
                <div className="mt-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-3.5 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Database className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-[11px] font-bold text-foreground">
                        Offline Sync Hub
                      </span>
                    </div>
                    <span className="text-[10px] text-amber-300 font-semibold">
                      IndexedDB
                    </span>
                  </div>
                  <p className="text-[10px] text-foreground/65 leading-relaxed">
                    Queued field actions &amp; bookings auto-sync when 2G/4G
                    returns.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Full Case Study Details (shown on /coming-projects page) */}
        {isFull && (
          <div id="roadmap" className="mt-16 space-y-16">
            {/* Problem & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/[0.02] border border-white/10"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider mb-4">
                  The Problem
                </span>
                <h3 className="text-2xl font-bold mb-3">
                  Fragmented Advice &amp; Low Connectivity
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  Smallholder farmers often deal with fragmented agricultural
                  advice, unreliable 2G/offline field connectivity, manual soil
                  health cards that are hard to interpret, delayed plant disease
                  diagnosis, and high upfront machinery costs.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-8 rounded-3xl bg-white/[0.02] border border-lime-500/20"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/20 text-lime-400 text-xs font-bold uppercase tracking-wider mb-4">
                  The Solution
                </span>
                <h3 className="text-2xl font-bold mb-3">
                  4 AI Agents + Offline Cooperative Grid
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  AgriBot brings four specialized AI agents and a local farmer
                  cooperative grid into a single mobile-first interface with
                  built-in Service Worker caching and an IndexedDB sync
                  queue—so field actions work offline and automatically sync
                  when connectivity returns.
                </p>
              </motion.div>
            </div>

            {/* 3-Tier Monorepo Architecture */}
            <div>
              <div className="mb-8">
                <h3 className="text-3xl font-bold mb-2">
                  3-Tier Monorepo{" "}
                  <span className="text-lime-400">Architecture</span>
                </h3>
                <p className="text-foreground/65">
                  Engineered across three decoupled services orchestrated with
                  Docker Compose.
                </p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {ARCHITECTURE_TIERS.map((tier, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col"
                  >
                    <div
                      className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border text-xs font-semibold mb-4 ${tier.accent}`}
                    >
                      {tier.icon}
                      {tier.tier}
                    </div>
                    <h4 className="text-xl font-bold mb-4">{tier.title}</h4>
                    <ul className="space-y-3 text-sm text-foreground/70 leading-relaxed">
                      {tier.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mt-2 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 4 Specialized AI Agents */}
            <div>
              <div className="mb-8">
                <h3 className="text-3xl font-bold mb-2">
                  4 Specialized{" "}
                  <span className="text-emerald-400">AI Agents</span>
                </h3>
                <p className="text-foreground/65">
                  Modular FastAPI endpoints tailored for end-to-end agronomy
                  and scheme guidance.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {AI_AGENTS.map((agent, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="p-7 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-lime-500/30 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-lime-500/15 text-lime-400 flex items-center justify-center">
                          {agent.icon}
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-lime-400">
                            {agent.agent}
                          </span>
                          <h4 className="text-lg font-bold">{agent.title}</h4>
                        </div>
                      </div>
                      <code className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-foreground/60 hidden sm:block">
                        {agent.file}
                      </code>
                    </div>
                    <p className="text-sm text-foreground/70 leading-relaxed">
                      {agent.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Coming Soon Roadmap Milestones */}
            <div>
              <div className="mb-8">
                <h3 className="text-3xl font-bold mb-2">
                  Release <span className="text-amber-400">Roadmap</span>
                </h3>
                <p className="text-foreground/65">
                  Tracking completed v2.0 prototype capabilities vs. production
                  release milestones.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-8 rounded-3xl bg-white/[0.02] border border-emerald-500/20">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-5">
                    <CheckCircle2 className="w-4 h-4" />
                    Completed in Prototype
                  </div>
                  <ul className="space-y-4 text-sm text-foreground/75 leading-relaxed">
                    {COMPLETED_MILESTONES.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-8 rounded-3xl bg-white/[0.02] border border-amber-500/20">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-5">
                    <Clock className="w-4 h-4" />
                    Upcoming for Production Release
                  </div>
                  <ul className="space-y-4 text-sm text-foreground/75 leading-relaxed">
                    {UPCOMING_MILESTONES.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
    </>
  );

  if (!isFull) {
    return (
      <div id="coming-projects" className="mt-24 pt-20 border-t border-white/10">
        {content}
      </div>
    );
  }

  return (
    <section
      id="coming-projects"
      className="pt-32 pb-24 relative bg-background overflow-hidden"
    >
      {/* Ambient Botanical Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-lime-500/10 rounded-full blur-[130px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {content}
      </div>
    </section>
  );
}
