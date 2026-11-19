import { motion } from "framer-motion";
import { Code2, BrainCircuit, Database, Terminal } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { skillCategories } from "../data/portfolioData";

export const Skills = () => {
  const categoryIcons = [Code2, BrainCircuit, Database, Terminal];

  return (
    <section id="skills" className="py-24 sm:py-32 relative bg-[#0B0B0D]/70 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 — TECHNICAL TOOLKIT"
          title="Engineered with Precision Tools."
          subtitle="A comprehensive overview of programming languages, machine learning toolchains, backend frameworks, and development environments."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((cat, idx) => {
            const Icon = categoryIcons[idx] || Code2;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 hover:border-[#D4AF37]/35 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1E1E24] to-[#121215] border border-[#D4AF37]/25 flex items-center justify-center text-[#E5C583] group-hover:scale-105 transition-transform">
                      <Icon size={22} className="text-[#D4AF37]" />
                    </div>
                    <span className="text-xs font-mono text-[#A19E95] tracking-widest uppercase">
                      Category 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#F5F3EF] mb-1.5 group-hover:text-[#F3E5AB] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#A19E95] mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                          skill.primary
                            ? "bg-[#18181D] text-[#F5F3EF] border border-[#D4AF37]/25 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10"
                            : "bg-[#121215] text-[#A19E95] border border-white/5 hover:text-[#F5F3EF] hover:border-white/20"
                        }`}
                      >
                        <span className="font-semibold">{skill.name}</span>
                        <span className="text-[10px] font-mono text-[#D4AF37]/80">
                          • {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#8E8B83]">
                  <span>Total proficiencies: {cat.skills.length}</span>
                  <span className="text-[#E5C583]">Verified in code & projects</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
