import { motion } from "framer-motion";
import { Trophy, Award, Rocket, Cpu, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { hackathons, type Hackathon } from "../data/portfolioData";

export const Hackathons = () => {
  const getIcon = (title: string) => {
    if (title.includes("Runner-Up")) return Trophy;
    if (title.includes("Smart India")) return Award;
    if (title.includes("AtomQuest")) return Rocket;
    if (title.includes("HACKZ")) return ShieldCheck;
    return Cpu;
  };

  return (
    <section id="hackathons" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 — HACKATHONS & COMPETITIONS"
          title="Competitive Excellence Under Pressure."
          subtitle="Podium recognitions, nationwide hackathon participations, and verifiable algorithmic competition submissions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hackathons.map((hackathon: Hackathon, idx: number) => {
            const Icon = getIcon(hackathon.title);
            const isPodium = hackathon.roleOrResult.includes("Runner-Up");

            return (
              <motion.article
                key={hackathon.event}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass-card rounded-2xl p-6 sm:p-7 border flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 ${
                  isPodium
                    ? "border-[#D4AF37]/50 shadow-lg shadow-[#D4AF37]/10 bg-gradient-to-b from-[#18181D] to-[#0E0E12]"
                    : "border-white/5 hover:border-[#D4AF37]/35"
                }`}
              >
                <div>
                  {/* Badge & Year */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono font-semibold ${
                        isPodium
                          ? "bg-[#D4AF37] text-[#090909]"
                          : "bg-[#18181B] text-[#E5C583] border border-[#D4AF37]/20"
                      }`}
                    >
                      {hackathon.badge}
                    </span>
                    <span className="text-xs font-mono text-[#8E8B83]">
                      {hackathon.year}
                    </span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isPodium
                          ? "bg-[#D4AF37]/20 text-[#F3E5AB] border border-[#D4AF37]/40"
                          : "bg-[#161619] text-[#D4AF37] border border-white/5"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F5F3EF] group-hover:text-[#F3E5AB] transition-colors leading-snug">
                        {hackathon.title}
                      </h3>
                      <span className="text-xs font-mono text-[#D4AF37] block mt-0.5 font-medium">
                        {hackathon.roleOrResult}
                      </span>
                    </div>
                  </div>

                  {/* Event */}
                  <p className="text-xs font-semibold text-[#D1CEBF] mb-2 font-mono">
                    {hackathon.event}
                  </p>

                  {/* Detail */}
                  <p className="text-xs sm:text-sm text-[#A19E95] leading-relaxed">
                    {hackathon.detail}
                  </p>
                </div>

                {/* Project Ref Pill */}
                {hackathon.projectRef && (
                  <div className="mt-5 pt-3 border-t border-white/5 text-[11px] font-mono text-[#8E8B83] flex items-center justify-between">
                    <span>Project:</span>
                    <span className="text-[#E5C583] font-medium">
                      {hackathon.projectRef}
                    </span>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
