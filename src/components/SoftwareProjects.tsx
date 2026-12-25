"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import AgriBotShowcase from "@/components/AgriBotShowcase";
import {
  Briefcase,
  Cloud,
  ExternalLink,
  FileSearch,
  Flame,
  Github,
  Languages,
  Lock,
  Map,
  Plane,
  Radio,
  Search,
  Server,
  Shield,
  Smartphone,
  Sparkles,
} from "lucide-react";

interface ProjectFeature {
  title: string;
  description: string;
  icon: ReactNode;
}

interface SoftwareProject {
  title: string;
  subtitle: string;
  description: string;
  highlightBadge?: string;
  logoSrc?: string;
  logoContainerClass?: string;
  icon: ReactNode;
  features: ProjectFeature[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  theme: {
    badgeGradient: string;
    badgeShadow: string;
    featureIconText: string;
    primaryBtn: string;
    visualGlow: string;
  };
  visual: ReactNode;
}

const PROJECTS: SoftwareProject[] = [
  {
    title: "Festive Surplus Run",
    subtitle: "Cloud Deadline Engine for Perishable Food Rescue",
    highlightBadge: "Built on AWS · AWS Hackathon",
    description:
      "Built on AWS for my DevOps journey, Festive Surplus Run is a perishable-asset deadline engine for wedding food rescue. It uses Strands AI intake, AWS Step Functions escalation rings, and atomic DynamoDB claims to turn late-night surplus into verified NGO pickups.",
    icon: <Flame className="w-6 h-6" />,
    features: [
      {
        title: "Strands AI Intake",
        description:
          "Extracts meals, cook time, and venue from caterer text or voice while enforcing food-safety windows.",
        icon: <Sparkles className="w-5 h-5" />,
      },
      {
        title: "Step Functions Escalation",
        description:
          "Broadcasts expanding 3 km → 5 km → 8 km shelter alerts with 30-minute no-show auto-release.",
        icon: <Radio className="w-5 h-5" />,
      },
      {
        title: "Atomic DynamoDB Claims",
        description:
          "Uses conditional writes to prevent double-booking and generates a zero-login Driver Pickup Pass.",
        icon: <Lock className="w-5 h-5" />,
      },
      {
        title: "AWS EC2 & SAM DevOps",
        description:
          "Served via FastAPI + Nginx on Ubuntu EC2 alongside serverless AWS SAM IaC and a 17-test suite.",
        icon: <Server className="w-5 h-5" />,
      },
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "AWS EC2",
      "Nginx",
      "Step Functions",
      "DynamoDB",
      "AWS SAM",
    ],
    liveUrl: "http://13.203.219.51",
    githubUrl: "https://github.com/imthiyasibnuibrahim/festive-surplus-run",
    theme: {
      badgeGradient: "from-amber-500 to-orange-600",
      badgeShadow: "shadow-amber-500/20",
      featureIconText: "text-amber-400",
      primaryBtn: "bg-amber-500 hover:bg-amber-600 shadow-amber-500/25",
      visualGlow: "from-amber-500/15",
    },
    visual: (
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[280px] aspect-[1/2] rounded-[2.5rem] border-[6px] border-white/10 bg-background shadow-2xl overflow-hidden flex flex-col"
      >
        {/* App Header */}
        <div className="h-16 border-b border-white/10 flex items-center justify-between px-5 bg-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
              <Flame className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground leading-none">
                Surplus Run
              </p>
              <p className="text-[10px] text-foreground/50 mt-0.5">
                Deadline Engine
              </p>
            </div>
          </div>
          <div className="px-2 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-[10px] font-semibold text-amber-300">
            AWS
          </div>
        </div>
        {/* Step Functions & Escalation Area */}
        <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden p-4 flex flex-col gap-3">
          {/* Escalation Ring Card */}
          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/10 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                Step Functions
              </span>
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            </div>
            <p className="text-sm font-bold text-foreground mb-1">
              3 km → 5 km → 8 km
            </p>
            <p className="text-[11px] text-foreground/65">
              T+15m Shelter Ring Active
            </p>
          </div>

          {/* Atomic Claim & AI Intake */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Lock className="w-4 h-4 text-amber-400 mb-2" />
              <p className="text-[11px] font-bold text-foreground mb-0.5">
                DynamoDB
              </p>
              <p className="text-[10px] text-emerald-400">Atomic Claim</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Sparkles className="w-4 h-4 text-orange-400 mb-2" />
              <p className="text-[11px] font-bold text-foreground mb-0.5">
                Strands AI
              </p>
              <p className="text-[10px] text-foreground/55">Safety Gate</p>
            </div>
          </div>

          {/* EC2 + SAM DevOps Footer Card */}
          <div className="mt-auto rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-3.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cloud className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-[11px] font-bold text-foreground">
                  EC2 · Nginx · SAM
                </span>
              </div>
              <span className="text-[10px] text-emerald-400 font-semibold">
                17 Tests
              </span>
            </div>
            <p className="text-[10px] text-foreground/65 leading-relaxed">
              4-persona rescue flow &amp; zero-login Driver Pickup Pass.
            </p>
          </div>
        </div>
      </motion.div>
    ),
  },
  {
    title: "CampusNav",
    subtitle: "Indoor Mapping & Navigation App",
    logoSrc: "/logos/campusnav.png",
    logoContainerClass: "bg-[#1a56db]",
    description:
      'CampusNav is a modern, cross-platform indoor mapping and campus navigation application. It provides an intuitive "digital twin" of a campus, helping students, staff, and visitors seamlessly locate classrooms, labs, offices, and facilities.',
    icon: <Map className="w-6 h-6" />,
    features: [
      {
        title: "Interactive Map",
        description:
          "Integrates an advanced digital twin using the Mappedin API, rendering detailed floor plans and point-to-point directions.",
        icon: <Map className="w-5 h-5" />,
      },
      {
        title: "Robust Directory",
        description:
          "A highly searchable directory that categorizes locations and maps them to staff/faculty present in those rooms.",
        icon: <Search className="w-5 h-5" />,
      },
      {
        title: "User Roles & Auth",
        description:
          "Secure JWT-based access control supporting diverse user roles, including student, staff, visitor, and admin.",
        icon: <Shield className="w-5 h-5" />,
      },
      {
        title: "Cross-Platform Ready",
        description:
          "Containerized with Capacitor, meaning the application can be seamlessly deployed as native iOS and Android apps.",
        icon: <Smartphone className="w-5 h-5" />,
      },
    ],
    techStack: [
      "React 19",
      "Vite",
      "TailwindCSS",
      "Mappedin JS",
      "Capacitor JS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    liveUrl: "https://the-campus-nav.vercel.app",
    githubUrl: "https://github.com/imthiyasibnuibrahim/theCampusNav",
    theme: {
      badgeGradient: "from-emerald-500 to-teal-600",
      badgeShadow: "shadow-emerald-500/20",
      featureIconText: "text-emerald-400",
      primaryBtn: "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/25",
      visualGlow: "from-emerald-500/10",
    },
    visual: (
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[280px] aspect-[1/2] rounded-[2.5rem] border-[6px] border-white/10 bg-background shadow-2xl overflow-hidden flex flex-col"
      >
        {/* App Header */}
        <div className="h-16 border-b border-white/10 flex items-center px-6 gap-3 bg-white/5">
          <div className="w-9 h-9 rounded-xl bg-[#1a56db] overflow-hidden flex items-center justify-center shrink-0">
            <Image
              src="/logos/campusnav.png"
              alt="CampusNav logo"
              width={36}
              height={36}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-2 w-24 bg-white/20 rounded-full" />
        </div>
        {/* App Map Area */}
        <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden p-4">
          {/* Simulated Path */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0 }}
          >
            <path
              d="M 40 80 Q 80 100 120 60 T 200 120"
              stroke="#10b981"
              strokeWidth="4"
              fill="none"
              strokeDasharray="6 6"
              className="animate-pulse"
            />
            <circle cx="40" cy="80" r="6" fill="#10b981" />
            <circle cx="200" cy="120" r="6" fill="#ef4444" />
          </svg>
          {/* Simulated UI Cards */}
          <div className="absolute bottom-4 left-4 right-4 h-24 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-4">
            <div className="h-3 w-3/4 bg-white/20 rounded-full mb-3" />
            <div className="h-2 w-1/2 bg-white/10 rounded-full mb-2" />
            <div className="h-2 w-1/3 bg-white/10 rounded-full" />
          </div>
        </div>
      </motion.div>
    ),
  },
  {
    title: "TravelGuard",
    subtitle: "AI-Powered Gulf Emigration & Travel Safety Assistant",
    logoSrc: "/logos/travelguard.jpg",
    logoContainerClass: "bg-white p-1",
    description:
      "TravelGuard is a trilingual, AI-powered pre-departure and transit safety web application built for first-time emigrants and travelers moving from Kerala & India to Gulf countries (UAE focus). Grounded in official MEA eMigrate, NORKA-Roots, UAE MOHAP, and UAE Labour Law guidelines, it protects travelers from recruitment scams, illegal employment contracts, and prohibited luggage items before they fly.",
    icon: <Shield className="w-6 h-6" />,
    features: [
      {
        title: "Offer & Contract Analyzer",
        description:
          "Analyzes job offer letters and employment contracts via text or photo upload using Gemini Vision, flagging scam tactics, visa fee deductions, and illegal passport retention.",
        icon: <FileSearch className="w-5 h-5" />,
      },
      {
        title: "Customs & Cabin Pack Check",
        description:
          "Verifies medicines, food, and valuables against UAE Federal Customs & MOHAP rules while tracking cabin lithium-battery safety and persistent carry-on checklists.",
        icon: <Briefcase className="w-5 h-5" />,
      },
      {
        title: "Boarding, SIM & Currency Tools",
        description:
          "Generates time-aware airport boarding timelines, curated UAE airport SIM recommendations, and real-time multi-currency conversion with offline cache fallback.",
        icon: <Plane className="w-5 h-5" />,
      },
      {
        title: "Trilingual & Emergency Ready",
        description:
          "Supports instant switching and speech synthesis across English, Malayalam, and Hindi, plus one-tap emergency contacts for Embassies, NORKA-Roots, and UAE Police.",
        icon: <Languages className="w-5 h-5" />,
      },
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Uvicorn",
      "Google Gemini API",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Pillow",
      "Docker",
      "Pytest",
    ],
    liveUrl: "https://travelguard.onrender.com",
    githubUrl: "https://github.com/imthiyasibnuibrahim/travel-guard",
    theme: {
      badgeGradient: "from-sky-500 to-blue-600",
      badgeShadow: "shadow-sky-500/20",
      featureIconText: "text-sky-400",
      primaryBtn: "bg-sky-500 hover:bg-sky-600 shadow-sky-500/25",
      visualGlow: "from-sky-500/10",
    },
    visual: (
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-[280px] aspect-[1/2] rounded-[2.5rem] border-[6px] border-white/10 bg-background shadow-2xl overflow-hidden flex flex-col"
      >
        {/* App Header */}
        <div className="h-16 border-b border-white/10 flex items-center justify-between px-5 bg-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white p-0.5 overflow-hidden flex items-center justify-center shrink-0">
              <Image
                src="/logos/travelguard.jpg"
                alt="TravelGuard logo"
                width={36}
                height={36}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="h-2 w-20 bg-white/20 rounded-full" />
          </div>
          <div className="px-2 py-1 rounded-full bg-sky-500/15 border border-sky-400/20 text-[10px] font-semibold text-sky-300">
            EN · ML · HI
          </div>
        </div>
        {/* App Safety Workspace */}
        <div className="flex-1 bg-[#0a0a0a] relative overflow-hidden p-4 flex flex-col gap-3">
          {/* Simulated Contract / Offer Scan Card */}
          <div className="rounded-2xl border border-sky-500/25 bg-sky-500/10 p-3.5">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="h-2 w-24 bg-white/25 rounded-full" />
              </div>
              <div className="h-4 w-12 rounded-full bg-emerald-500/20 border border-emerald-400/30" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-full bg-white/15 rounded-full" />
              <div className="h-2 w-4/5 bg-white/10 rounded-full" />
            </div>
          </div>

          {/* Simulated Customs & Boarding Modules */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Briefcase className="w-4 h-4 text-sky-400 mb-2" />
              <div className="h-2 w-3/4 bg-white/20 rounded-full mb-1.5" />
              <div className="h-1.5 w-1/2 bg-white/10 rounded-full" />
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <Plane className="w-4 h-4 text-amber-400 mb-2" />
              <div className="h-2 w-3/4 bg-white/20 rounded-full mb-1.5" />
              <div className="h-1.5 w-1/2 bg-white/10 rounded-full" />
            </div>
          </div>

          {/* Simulated Emergency & FX Card */}
          <div className="mt-auto h-24 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-2/3 bg-white/25 rounded-full" />
              <span className="w-2 h-2 rounded-full bg-sky-400" />
            </div>
            <div className="space-y-2">
              <div className="h-2 w-1/2 bg-white/15 rounded-full" />
              <div className="h-2 w-1/3 bg-white/10 rounded-full" />
            </div>
          </div>
        </div>
      </motion.div>
    ),
  },
];

export default function SoftwareProjects() {
  return (
    <section
      id="engineering"
      className="py-24 relative bg-background border-t border-white/5"
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-semibold mb-6">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            Software Engineering
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Selected{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent">
              Works
            </span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            Showcasing full-stack applications and complex systems designed to
            solve real-world problems.
          </p>
        </motion.div>

        <div className="space-y-12">
          {PROJECTS.map((project) => (
            <motion.div
              key={project.title}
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
                    {project.logoSrc ? (
                      <div
                        className={`w-12 h-12 rounded-2xl ${project.logoContainerClass ?? "bg-white p-1"} flex items-center justify-center shadow-lg ${project.theme.badgeShadow} overflow-hidden shrink-0`}
                      >
                        <Image
                          src={project.logoSrc}
                          alt={`${project.title} logo`}
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.theme.badgeGradient} flex items-center justify-center shadow-lg ${project.theme.badgeShadow} text-white shrink-0`}
                      >
                        {project.icon}
                      </div>
                    )}
                    <div>
                      <h3 className="text-3xl font-bold">{project.title}</h3>
                      <p className="text-foreground/50 text-sm font-medium">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>
                  {project.highlightBadge && (
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide">
                      <Cloud className="w-3.5 h-3.5" />
                      {project.highlightBadge}
                    </span>
                  )}
                </div>

                <p className="text-foreground/80 text-lg leading-relaxed mb-8">
                  {project.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div
                        className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center ${project.theme.featureIconText}`}
                      >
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

                <div className="mb-10">
                  <h4 className="text-sm font-bold text-foreground/50 uppercase tracking-wider mb-4">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-auto">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full ${project.theme.primaryBtn} text-white font-semibold transition-colors shadow-lg`}
                  >
                    <ExternalLink className="w-5 h-5" />
                    Live Demo / Working Link
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/10"
                  >
                    <Github className="w-5 h-5" />
                    GitHub Repository
                  </a>
                </div>
              </div>

              {/* Visual Side */}
              <div className="w-full lg:w-2/5 relative min-h-[400px] lg:min-h-full bg-[#050505] border-t lg:border-t-0 lg:border-l border-white/5 overflow-hidden flex items-center justify-center p-8">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.theme.visualGlow} to-transparent z-0`}
                />
                {project.visual}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Upcoming Projects Subsection inside Engineering */}
        <AgriBotShowcase variant="compact" />
      </div>
    </section>
  );
}
