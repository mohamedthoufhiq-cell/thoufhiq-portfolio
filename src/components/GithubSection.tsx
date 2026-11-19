import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SectionHeading } from "./SectionHeading";
import { profile, githubSpotlights } from "../data/portfolioData";

export const GithubSection = () => {
  return (
    <section id="github" className="py-24 sm:py-32 relative bg-[#0B0B0D]/80 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="08 — OPEN SOURCE & REPOSITORIES"
            title="Building in the Open on GitHub."
            subtitle="Explore public repositories, algorithmic implementations, and backend prototypes hosted under @mohamedthoufhiq-cell."
          />

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn-gold-secondary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 self-start md:self-auto mb-12 shrink-0"
          >
            <FaGithub size={16} />
            <span>Follow @mohamedthoufhiq-cell</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {githubSpotlights.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-white/5 hover:border-[#D4AF37]/45 transition-all duration-300 group hover:-translate-y-1 block"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm font-mono text-[#D4AF37]">
                  <GitBranch size={16} />
                  <span className="font-semibold text-[#F5F3EF] group-hover:text-[#F3E5AB] transition-colors">
                    {repo.name}
                  </span>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-[#8E8B83] group-hover:text-[#F3E5AB] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>

              <p className="text-xs sm:text-sm text-[#A19E95] leading-relaxed mb-5">
                {repo.description}
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-[#8E8B83] pt-4 border-t border-white/5">
                <span className="flex items-center gap-1.5 text-[#D1CEBF]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></span>
                  {repo.language}
                </span>
                <span className="flex items-center gap-1 text-[#E5C583]">
                  <Star size={13} />
                  <span>{repo.stars}</span>
                </span>
                <span className="ml-auto text-[11px] text-[#A19E95] group-hover:text-[#F3E5AB] transition-colors">
                  View on GitHub ↗
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
