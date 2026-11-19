import { motion } from "framer-motion";
import { Calendar, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { experiences } from "../data/portfolioData";

export const Experience = () => {
  return (
    <section id="experience" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 — WORK EXPERIENCE & INTERNSHIPS"
          title="Practical Engineering Experience."
          subtitle="Real-world internships spanning UI/UX architecture, cloud computing infrastructure, and digital strategies."
        />

        <div className="relative border-l border-[#D4AF37]/25 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="relative group"
            >
              {/* Timeline Gold Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-5 h-5 rounded-full bg-[#0A0A0C] border-2 border-[#D4AF37] flex items-center justify-center group-hover:scale-125 transition-transform">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37] group-hover:bg-[#F3E5AB]"></div>
              </div>

              {/* Experience Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 group-hover:border-[#D4AF37]/35 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37]/15 text-[#E5C583] border border-[#D4AF37]/30 text-xs font-mono font-medium">
                        {exp.type}
                      </span>
                      <span className="text-xs font-mono text-[#8E8B83]">
                        {exp.company === "CodSoft" ? "Verified Role" : "Internship"}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3EF] group-hover:text-[#F3E5AB] transition-colors">
                      {exp.role}{" "}
                      <span className="text-[#D4AF37] font-medium text-lg">
                        @ {exp.company}
                      </span>
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141417] border border-white/5 text-xs font-mono text-[#A19E95] w-fit">
                    <Calendar size={13} className="text-[#D4AF37]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#C7C3B7] leading-relaxed mb-5">
                  {exp.description}
                </p>

                <div className="space-y-2 pt-4 border-t border-white/5">
                  <span className="text-xs font-mono text-[#8E8B83] uppercase tracking-wider block mb-2">
                    Key Contributions & Deliverables:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {exp.highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#D1CEBF]"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-[#D4AF37] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
