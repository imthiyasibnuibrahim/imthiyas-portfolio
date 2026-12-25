"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Layers,
  Sprout,
  X,
} from "lucide-react";

interface PaidProject {
  id: string;
  title: string;
  clientSubtitle: string;
  logoSrc?: string;
  statusBadge: string;
  projectType: string;
  exportJob: string;
  howBuilt: string;
  websiteDetails: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
}

const PAID_PROJECTS: PaidProject[] = [
  {
    id: "shastika-global-website",
    title: "Shastika Global",
    clientSubtitle: "Shastika Global Impex Private Limited",
    logoSrc: "/shastika-global-logo.jpg",
    statusBadge: "Frontend Prototype Only",
    projectType: "Client Website · Agricultural Export",
    exportJob:
      "B2B farm-direct agricultural exporter from Erode, Tamil Nadu supplying fresh coconuts, bananas, watermelon, and vegetables to global buyers via FCL/LCL sea freight.",
    howBuilt:
      "Built from scratch as a clean, multi-page frontend-only prototype using semantic HTML5, custom CSS3, and vanilla JavaScript, deployed on Vercel (no backend).",
    websiteDetails: [
      "8 responsive pages: Home, About, Products, Gallery, Process, Certifications (IEC, APEDA, UDYAM, MSME), Leadership, and Contact/FAQ.",
      "Interactive category filters across the 7-product export catalog (Coconut, Fruits, Vegetables) and visual gallery.",
      "Pop-up Product Specification modal and Leadership profile modal built with vanilla JS.",
      "3-tab export workflow switcher, 8-stage export process view, and FAQ accordion.",
      "B2B Request a Quote (RFQ) form with client-side Email & WhatsApp routing plus a floating WhatsApp Export Desk button.",
    ],
    techStack: ["HTML5", "CSS3", "Vanilla JS", "Vercel", "Frontend Only"],
    liveUrl: "https://shastika-global-website.vercel.app",
    githubUrl: "https://github.com/imthiyasibnuibrahim/shastika-global-website.git",
  },
];

export default function PaidProjects() {
  const [selectedProject, setSelectedProject] = useState<PaidProject | null>(
    null
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="paid-projects"
      className="py-24 relative bg-background border-t border-white/5 overflow-hidden"
    >
      {/* Ambient Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[130px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold mb-6">
            <Briefcase className="w-4 h-4" />
            Client &amp; Commercial Work
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Paid{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              Projects
            </span>
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto text-lg">
            Client websites and prototypes built for real businesses. Click any
            project card to view details, live demo, and source code.
          </p>
        </motion.div>

        {/* Simple Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {PAID_PROJECTS.map((project) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35 }}
              className="text-left p-7 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/40 hover:bg-white/[0.05] backdrop-blur-xl transition-all group flex flex-col justify-between cursor-pointer shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  {project.logoSrc ? (
                    <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-lg overflow-hidden shrink-0">
                      <Image
                        src={project.logoSrc}
                        alt={`${project.title} logo`}
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : null}
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-300 text-xs font-semibold">
                    {project.statusBadge}
                  </span>
                </div>

                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1.5">
                  {project.projectType}
                </p>
                <h3 className="text-2xl font-bold text-foreground mb-1 group-hover:text-emerald-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-foreground/50 mb-4">
                  {project.clientSubtitle}
                </p>

                <p className="text-sm text-foreground/75 leading-relaxed mb-5">
                  {project.exportJob}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-medium text-foreground/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-sm font-semibold text-emerald-400">
                <span>View Details, Demo &amp; GitHub</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Pop-up Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 md:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="paid-project-modal-title"
              className="w-full max-w-2xl rounded-[2rem] bg-[#111111] border border-white/15 shadow-2xl overflow-hidden my-auto"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 border-b border-white/10 flex items-start justify-between gap-4 bg-white/[0.02]">
                <div className="flex items-center gap-3.5">
                  {selectedProject.logoSrc ? (
                    <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-lg overflow-hidden shrink-0">
                      <Image
                        src={selectedProject.logoSrc}
                        alt={`${selectedProject.title} logo`}
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : null}
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3
                        id="paid-project-modal-title"
                        className="text-2xl font-bold text-foreground"
                      >
                        {selectedProject.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-semibold">
                        {selectedProject.statusBadge}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/60">
                      {selectedProject.clientSubtitle}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-foreground/70 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 md:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                {/* Prototype Notice */}
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-400/25 text-xs md:text-sm text-amber-200/90 leading-relaxed">
                  <strong>Note:</strong> This is a{" "}
                  <strong>frontend-only prototype</strong> built for the client
                  to demonstrate the site layout, catalog, and client-side quote
                  flows (no backend connected).
                </div>

                {/* Client Export Business */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-2">
                    <Sprout className="w-4 h-4" />
                    What They Do (Exporting)
                  </h4>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {selectedProject.exportJob}
                  </p>
                </div>

                {/* How I Built It */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    How I Built the Website
                  </h4>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {selectedProject.howBuilt}
                  </p>
                </div>

                {/* What's Inside the Website */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    What I Built in the Website
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.websiteDetails.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-foreground/75 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className="p-6 md:px-8 border-t border-white/10 bg-white/[0.02] flex flex-wrap gap-3">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors shadow-lg shadow-emerald-500/25"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors border border-white/10"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
