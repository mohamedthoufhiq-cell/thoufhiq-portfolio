import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { trainings, type Training } from "../data/portfolioData";

export const TrainingSection = () => {
  return (
    <section id="training" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 — SPECIALIZED TRAINING & SIMULATIONS"
          title="Applied Industry Job Simulations."
          subtitle="Immersive real-world training experiences bridging academic theory with enterprise analytics workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {trainings.map((train: Training, idx: number) => (
            <motion.div
              key={train.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 sm:p-7 border border-white/5 hover:border-[#D4AF37]/35 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#141418] border border-[#D4AF37]/25 flex items-center justify-center text-[#E5C583]">
                    <TrendingUp size={19} className="text-[#D4AF37]" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#18181D] text-[#D4AF37] border border-[#D4AF37]/20 text-[10px] font-mono">
                    {train.type}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5F3EF] group-hover:text-[#F3E5AB] transition-colors mb-1.5">
                  {train.title}
                </h3>

                <p className="text-xs font-mono font-semibold text-[#D4AF37] mb-3">
                  {train.organization}
                </p>

                <p className="text-xs sm:text-sm text-[#A19E95] leading-relaxed mb-6">
                  {train.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <span className="text-[11px] font-mono text-[#8E8B83] uppercase tracking-wider block mb-2">
                  Skills & Techniques Mastered:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {train.skillsAcquired.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded bg-[#17171B] border border-white/5 text-[11px] font-mono text-[#D1CEBF]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
