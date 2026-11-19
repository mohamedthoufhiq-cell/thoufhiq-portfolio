import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SectionHeading } from "./SectionHeading";
import { projects, type Project } from "../data/portfolioData";

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filterOptions = ["All", "AI & Systems", "Backend & Python", "Competitions"];

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "AI & Systems") {
      return (
        p.title.includes("Innovation") ||
        p.title.includes("Student") ||
        p.title.includes("MEDSEAL")
      );
    }
    if (activeFilter === "Backend & Python") {
      return p.title.includes("Rate Limiter") || p.title.includes("Student");
    }
    if (activeFilter === "Competitions") {
      return (
        p.title.includes("Quantum") ||
        p.title.includes("Aquarhythm") ||
        p.title.includes("MEDSEAL")
      );
    }
    return true;
  });

  return (
    <section id="projects" className="py-24 sm:py-32 relative bg-[#0B0B0D]/80 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="04 — SELECTED ARCHITECTURES & WORK"
            title="Engineered with Purpose."
            subtitle="Real software prototypes, algorithms, and technical concepts tackling student intelligence, rate limiting, and healthcare."
          />

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#141418] border border-white/10 w-fit self-start md:self-auto mb-12">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeFilter === filter
                    ? "bg-[#D4AF37] text-[#080808] font-bold shadow-md shadow-[#D4AF37]/30"
                    : "text-[#A19E95] hover:text-[#F5F3EF]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project: Project, idx: number) => (
              <motion.article
                layout
                key={project.number + project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card rounded-2xl p-6 sm:p-7 border border-white/5 hover:border-[#D4AF37]/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/60"
              >
                <div>
                  {/* Top Bar: Number & Status */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-2xl font-extrabold gold-gradient-text tracking-tighter">
                      {project.number}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#1A1A1E] text-[#E5C583] border border-[#D4AF37]/20 text-[10px] font-mono font-medium">
                      {project.status}
                    </span>
                  </div>

                  {/* Category */}
                  <span className="text-[10px] font-mono tracking-widest text-[#9C7F37] uppercase block mb-1.5 font-bold">
                    {project.category}
                  </span>

                  {/* Title */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3EF] group-hover:text-[#F3E5AB] transition-colors mb-2">
                    {project.title}
                  </h3>

                  {/* Tagline */}
                  <p className="text-xs font-semibold text-[#D1CEBF] mb-3">
                    {project.tagline}
                  </p>

                  {/* Detailed Description */}
                  <p className="text-xs sm:text-sm text-[#A19E95] leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-1.5 mb-6 pt-3 border-t border-white/5">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-1.5 text-xs text-[#C7C3B7]"
                      >
                        <Check size={13} className="text-[#D4AF37] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Tech Stack Chips & Action Link */}
                <div className="pt-4 border-t border-white/5 mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-[#151518] border border-white/5 text-[11px] font-mono text-[#D1CEBF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#F3E5AB] hover:text-[#FFFFFF] transition-colors"
                    >
                      <FaGithub size={14} />
                      <span>Source Repository</span>
                      <ArrowUpRight size={13} />
                    </a>

                    {project.kaggleUrl && (
                      <a
                        href={project.kaggleUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono text-[#A19E95] hover:text-[#E5C583] ml-auto transition-colors"
                      >
                        <span>Kaggle Notebook</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
