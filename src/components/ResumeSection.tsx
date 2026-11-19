import { motion } from "framer-motion";
import { Download, ExternalLink, FileText, CheckCircle2, Award, Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { profile } from "../data/portfolioData";

export const ResumeSection = () => {
  return (
    <section id="resume" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="09 — OFFICIAL CURRICULUM VITAE"
          title="Resume & Qualifications Overview."
          subtitle="A comprehensive summary of academic records, software engineering experience, and technical accomplishments."
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/35 relative overflow-hidden shadow-2xl shadow-black/80"
        >
          {/* Subtle champagne gold background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Resume Details */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs font-mono font-semibold text-[#F3E5AB]">
                  Official Candidate Resume
                </span>
                <span className="text-xs font-mono text-[#84CC16] flex items-center gap-1.5">
                  <CheckCircle2 size={14} />
                  <span>Verified 2026 Edition</span>
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F3EF] mb-2">
                  {profile.fullName}
                </h3>
                <p className="text-sm sm:text-base text-[#D4AF37] font-medium font-mono">
                  {profile.degree} · CGPA {profile.cgpa}/10
                </p>
                <p className="text-xs sm:text-sm text-[#A19E95] mt-1">
                  {profile.college} (2024–2028)
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#141418] border border-white/5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] mb-1">
                    <Briefcase size={14} />
                    <span>Work Experience</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F3EF]">
                    4 Internships
                  </div>
                  <div className="text-[11px] text-[#8E8B83] mt-0.5">
                    CodSoft, Inamigos, CodTech, Labmentix
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#141418] border border-white/5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] mb-1">
                    <Award size={14} />
                    <span>Hackathons</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F3EF]">
                    Podium & National
                  </div>
                  <div className="text-[11px] text-[#8E8B83] mt-0.5">
                    Adi Shankara 2nd Runner Up, SIH '26
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#141418] border border-white/5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] mb-1">
                    <GraduationCap size={14} />
                    <span>Certifications</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F5F3EF]">
                    6 Credentials
                  </div>
                  <div className="text-[11px] text-[#8E8B83] mt-0.5">
                    HackerRank, MongoDB, Forage, NoviTech
                  </div>
                </div>
              </div>
            </div>

            {/* Right Download CTAs */}
            <div className="lg:col-span-4 flex flex-col items-stretch gap-4 justify-center bg-[#09090C]/90 p-6 sm:p-7 rounded-2xl border border-white/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#A19E95] uppercase">Format: PDF</div>
                  <div className="text-sm font-bold text-[#F5F3EF]">Mohamed_Thoufhiq_Resume.pdf</div>
                </div>
              </div>

              <a
                href={profile.resumePath}
                download="Mohamed_Thoufhiq_Resume.pdf"
                className="btn-gold-primary py-3.5 px-6 rounded-xl text-sm inline-flex items-center justify-center gap-2.5 w-full shadow-lg"
              >
                <Download size={16} />
                <span>Download Official Resume</span>
              </a>

              <a
                href={profile.resumePath}
                target="_blank"
                rel="noreferrer"
                className="btn-gold-secondary py-3 px-6 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 w-full text-center"
              >
                <span>View in New Tab</span>
                <ExternalLink size={14} />
              </a>

              <p className="text-[11px] font-mono text-center text-[#706D66] mt-1">
                Direct PDF file hosted in portfolio assets
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
