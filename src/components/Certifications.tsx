import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { certifications, type Certification } from "../data/portfolioData";

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 sm:py-32 relative bg-[#0B0B0D]/70 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 — VERIFIED CREDENTIALS"
          title="Certified Industry Competence."
          subtitle="Validated certifications across SQL, data analytics, document databases, Python, and enterprise simulations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert: Certification, idx: number) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="glass-card rounded-2xl p-6 border border-white/5 hover:border-[#D4AF37]/35 transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-105 transition-transform">
                    <Award size={20} />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#8E8B83]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#F5F3EF] group-hover:text-[#F3E5AB] transition-colors mb-2 leading-snug">
                  {cert.name}
                </h3>

                <p className="text-sm font-semibold text-[#D4AF37] mb-1 font-mono">
                  {cert.issuer}
                </p>

                <p className="text-xs text-[#A19E95] leading-relaxed">
                  {cert.domain}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#84CC16]">
                  <CheckCircle2 size={13} />
                  <span>Verified Credential</span>
                </span>
                <span className="text-[11px] font-mono text-[#8E8B83]">
                  Issued
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
