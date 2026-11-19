import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Download,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/portfolioData";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:py-32 overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-br from-[#D4AF37]/10 via-[#F3E5AB]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -top-10 -right-20 w-[450px] h-[450px] bg-gradient-to-b from-[#C5A059]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#161619] border border-[#D4AF37]/30 text-xs font-mono text-[#E5C583] mb-6 shadow-sm shadow-black/60">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]"></span>
              </span>
              <span className="tracking-wide uppercase font-semibold">
                Open to Internship Opportunities
              </span>
            </div>

            {/* Intro Eyebrow */}
            <span className="text-xs sm:text-sm font-mono tracking-widest text-[#A19E95] uppercase mb-2">
              Hello, World. I am
            </span>

            {/* Hero Main Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F5F3EF] leading-[1.08] mb-4">
              Mohamed{" "}
              <span className="gold-gradient-text">
                Thoufhiq.
              </span>
            </h1>

            {/* Tagline */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#D1CEBF] leading-snug mb-5 max-w-2xl">
              Engineering intelligent backend architectures, scalable systems, and{" "}
              <span className="text-[#E5C583]">data-driven AI solutions.</span>
            </h2>

            {/* Academic & Bio Summary */}
            <p className="text-base sm:text-lg text-[#A19E95] leading-relaxed mb-8 max-w-2xl">
              B.Tech Artificial Intelligence & Data Science undergraduate at{" "}
              <span className="text-[#F5F3EF] font-medium">
                Dhaanish Ahmed College of Engineering, Chennai
              </span>{" "}
              (2024–2028) with a{" "}
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#F3E5AB] border border-[#D4AF37]/30 font-mono text-sm font-semibold">
                CGPA of 8.9
              </span>
              . Committed to transforming theoretical foundations into high-impact, verifiable software.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-9">
              <a
                href="#projects"
                className="btn-gold-primary px-6 py-3.5 rounded-xl text-sm inline-flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight size={17} />
              </a>

              <a
                href={profile.resumePath}
                download="Mohamed_Thoufhiq_Resume.pdf"
                className="btn-gold-secondary px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Download size={17} className="text-[#E5C583]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="px-5 py-3.5 rounded-xl text-sm font-medium text-[#A19E95] hover:text-[#F3E5AB] border border-white/5 hover:border-[#D4AF37]/30 transition-all inline-flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <Mail size={16} />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Verified Social Channels & Location */}
            <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-white/10 w-full text-xs text-[#A19E95]">
              <div className="flex items-center gap-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-[#141416] border border-[#26262A] text-[#D1CEBF] hover:text-[#F3E5AB] hover:border-[#D4AF37]/50 transition-all shadow-sm"
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-[#141416] border border-[#26262A] text-[#D1CEBF] hover:text-[#F3E5AB] hover:border-[#D4AF37]/50 transition-all shadow-sm"
                >
                  <FaLinkedin size={17} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send Email"
                  className="p-2.5 rounded-lg bg-[#141416] border border-[#26262A] text-[#D1CEBF] hover:text-[#F3E5AB] hover:border-[#D4AF37]/50 transition-all shadow-sm"
                >
                  <Mail size={17} />
                </a>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-[#8E8B83]">
                <MapPin size={14} className="text-[#D4AF37]" />
                <span>Tamil Nadu, India</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Initials-Based Portrait Badge & Architecture Visual */}
          <motion.div
            className="lg:col-span-5 flex justify-center relative"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
              {/* Outer Glowing Concentric Rings */}
              <div className="absolute inset-0 rounded-full border border-[#D4AF37]/15 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-dashed border-[#D4AF37]/25 animate-[spin_28s_linear_infinite_reverse]" />
              <div className="absolute inset-14 rounded-full border border-[#D4AF37]/20" />

              {/* Central Luxury Monogram Card (Initials-Based Portrait) */}
              <div className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-b from-[#17171B] via-[#0E0E10] to-[#070708] border border-[#D4AF37]/35 shadow-2xl shadow-black p-6 flex flex-col items-center justify-between overflow-hidden group">
                {/* Background Shimmer & Grain */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/15 via-transparent to-transparent opacity-80" />
                
                {/* Top Badge */}
                <div className="relative z-10 w-full flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest text-[#E5C583] uppercase flex items-center gap-1.5">
                    <Sparkles size={11} className="text-[#D4AF37]" />
                    AI & Systems Core
                  </span>
                  <span className="text-[10px] font-mono text-[#D4AF37] px-2 py-0.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                    CGPA 8.9
                  </span>
                </div>

                {/* Central Monogram */}
                <div className="relative z-10 flex flex-col items-center my-auto">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#F3E5AB] via-[#D4AF37] to-[#8C620B] p-[2px] shadow-lg shadow-[#D4AF37]/25 mb-3 group-hover:scale-105 transition-transform duration-500">
                    <div className="w-full h-full bg-[#09090A] rounded-[14px] flex items-center justify-center">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl gold-gradient-text tracking-tighter">
                        MT
                      </span>
                    </div>
                  </div>
                  <span className="font-display text-sm font-bold text-[#F5F3EF] tracking-wide">
                    Mohamed Thoufhiq
                  </span>
                  <span className="text-[11px] font-mono text-[#A19E95] mt-0.5">
                    B.Tech AI & Data Science
                  </span>
                </div>

                {/* Bottom Code Mini-Terminal */}
                <div className="relative z-10 w-full bg-[#050506]/90 border border-white/5 rounded-xl px-3 py-2 text-[10px] font-mono text-[#A19E95] flex items-center justify-between">
                  <span className="text-[#E5C583] font-semibold">status:</span>
                  <span className="text-[#84CC16]">ready_to_build</span>
                  <span className="text-[#64748B]">v2024.28</span>
                </div>
              </div>

              {/* Floating Architectural Badge - Top Right */}
              <motion.div
                className="absolute -top-3 right-0 sm:-right-4 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111114]/95 border border-[#D4AF37]/35 shadow-xl shadow-black/80 text-xs font-medium text-[#F5F3EF]"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-6 h-6 rounded-md bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                  <Code2 size={14} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[#F5F3EF]">Backend & Systems</div>
                  <div className="text-[9px] font-mono text-[#A19E95]">Python · AsyncIO · SQL</div>
                </div>
              </motion.div>

              {/* Floating Architectural Badge - Bottom Left */}
              <motion.div
                className="absolute -bottom-4 left-0 sm:-left-4 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111114]/95 border border-[#D4AF37]/35 shadow-xl shadow-black/80 text-xs font-medium text-[#F5F3EF]"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="w-6 h-6 rounded-md bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                  <BrainCircuit size={14} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-[#F5F3EF]">AI & Data Science</div>
                  <div className="text-[9px] font-mono text-[#A19E95]">ML · Recommendation Logic</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            className="group flex flex-col items-center gap-2 text-xs font-mono text-[#77746C] hover:text-[#E5C583] transition-colors focus:outline-none"
          >
            <span className="tracking-widest uppercase">Scroll to explore</span>
            <div className="w-7 h-10 rounded-full border border-[#2E2E33] group-hover:border-[#D4AF37]/50 flex items-start justify-center p-1.5 transition-colors">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={14} className="text-[#D4AF37]" />
              </motion.div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
