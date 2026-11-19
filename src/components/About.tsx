import { motion } from "framer-motion";
import { GraduationCap, Award, Languages, Cpu, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { profile } from "../data/portfolioData";

export const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 — ABOUT & EDUCATION"
          title="Curiosity Engineered into Capability."
          subtitle="Combining mathematical foundations, intelligent algorithms, and production-grade software engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Narrative Column */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 text-base sm:text-lg text-[#C7C3B7] leading-relaxed">
              <h3 className="font-display text-2xl font-bold text-[#F5F3EF]">
                Transforming complex engineering problems into scalable, elegant systems.
              </h3>
              <p>
                I am a third-year undergraduate specializing in{" "}
                <span className="text-[#E5C583] font-semibold">
                  Artificial Intelligence and Data Science
                </span>{" "}
                at Dhaanish Ahmed College of Engineering, Chennai, maintaining an academic CGPA of{" "}
                <span className="text-[#F5F3EF] font-bold font-mono">8.9/10</span>.
              </p>
              <p>
                My focus spans the entire spectrum from algorithmic foundations and distributed backend engineering to intelligent recommendation logic and data pipelines. Rather than treating AI as a black box, I am passionate about how deterministic backend design, rigorous concurrency models, and machine intelligence converge to solve authentic real-world challenges.
              </p>
              <p>
                Whether developing dual-policy rate limiters for LLM gateways in Python AsyncIO, authoring verifiable quantum circuit compilation scripts on Kaggle, or architecting student operating systems, I prioritize verifiable execution, modularity, and clean code.
              </p>
            </div>

            {/* Core Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card rounded-xl p-5 border border-white/5 hover:border-[#D4AF37]/30 transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] mb-3">
                  <Cpu size={18} />
                </div>
                <h4 className="font-display font-semibold text-sm text-[#F5F3EF] mb-1">
                  Systems & Concurrency
                </h4>
                <p className="text-xs text-[#A19E95] leading-relaxed">
                  AsyncIO, rate-limiting algorithms, memory-optimized deque data structures.
                </p>
              </div>

              <div className="glass-card rounded-xl p-5 border border-white/5 hover:border-[#D4AF37]/30 transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] mb-3">
                  <Award size={18} />
                </div>
                <h4 className="font-display font-semibold text-sm text-[#F5F3EF] mb-1">
                  Intelligent Logic
                </h4>
                <p className="text-xs text-[#A19E95] leading-relaxed">
                  Recommendation scoring, multi-criteria heuristics, and data analytics.
                </p>
              </div>

              <div className="glass-card rounded-xl p-5 border border-white/5 hover:border-[#D4AF37]/30 transition-all">
                <div className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37] mb-3">
                  <Languages size={18} />
                </div>
                <h4 className="font-display font-semibold text-sm text-[#F5F3EF] mb-1">
                  Multilingual
                </h4>
                <p className="text-xs text-[#A19E95] leading-relaxed">
                  Fluent in English, Native Tamil, and Conversational Malayalam.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education Spotlight & Languages */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {/* Education Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-7 border border-[#D4AF37]/30 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#D4AF37]/10 rounded-full blur-2xl group-hover:bg-[#D4AF37]/20 transition-all pointer-events-none" />

              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F3E5AB] to-[#D4AF37] p-[1.5px]">
                  <div className="w-full h-full bg-[#0A0A0C] rounded-[10px] flex items-center justify-center text-[#E5C583]">
                    <GraduationCap size={24} />
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs font-mono font-semibold text-[#F3E5AB]">
                  CGPA: 8.9 / 10
                </span>
              </div>

              <span className="text-[11px] font-mono tracking-widest text-[#E5C583] uppercase block mb-1">
                Undergraduate Degree
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F3EF] mb-2 leading-tight">
                {profile.degree}
              </h3>
              <p className="text-sm font-medium text-[#D1CEBF] mb-4">
                {profile.college}
              </p>

              <div className="flex items-center gap-4 text-xs font-mono text-[#A19E95] pb-5 border-b border-white/10 mb-5">
                <span className="px-2.5 py-1 rounded bg-white/5 border border-white/5">
                  Academic Years: {profile.graduation}
                </span>
                <span className="px-2.5 py-1 rounded bg-[#D4AF37]/10 text-[#E5C583] border border-[#D4AF37]/20">
                  Status: Third Year
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono text-[#8E8B83] uppercase tracking-wider block">
                  Key Coursework & Domains:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#D1CEBF]">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#D4AF37]" />
                    <span>Machine Learning</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#D4AF37]" />
                    <span>Data Structures</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#D4AF37]" />
                    <span>Data Analytics & SQL</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#D4AF37]" />
                    <span>Cloud & Systems</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Language Fluency Card */}
            <div className="glass-card rounded-2xl p-6 border border-white/10">
              <span className="text-[11px] font-mono tracking-widest text-[#A19E95] uppercase block mb-3">
                Languages & Communication
              </span>
              <div className="grid grid-cols-3 gap-3">
                {profile.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="p-3 rounded-xl bg-[#141417] border border-white/5 text-center"
                  >
                    <div className="font-display font-semibold text-sm text-[#F5F3EF]">
                      {lang.name}
                    </div>
                    <div className="text-[11px] font-mono text-[#D4AF37] mt-0.5">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
