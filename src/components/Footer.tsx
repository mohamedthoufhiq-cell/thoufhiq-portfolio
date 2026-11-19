import { ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/portfolioData";

const CURRENT_YEAR = 2026;

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Hackathons", href: "#hackathons" },
    { label: "Certifications", href: "#certifications" },
    { label: "Training", href: "#training" },
    { label: "GitHub", href: "#github" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="border-t border-[#D4AF37]/15 bg-[#070709] py-14 sm:py-16 text-[#A19E95] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F3E5AB] via-[#D4AF37] to-[#AA7C11] p-[1px]">
                <div className="w-full h-full bg-[#0A0A0A] rounded-[7px] flex items-center justify-center">
                  <span className="font-display font-bold text-sm text-[#F3E5AB]">T.</span>
                </div>
              </div>
              <span className="font-display font-bold text-lg text-[#F5F3EF] tracking-wider">
                THOUFHIQ<span className="text-[#D4AF37]">.</span>
              </span>
            </a>
            <p className="text-xs text-[#7A7770] text-center md:text-left max-w-sm">
              B.Tech Artificial Intelligence and Data Science at Dhaanish Ahmed College of Engineering, Chennai.
            </p>
          </div>

          {/* Social Profiles */}
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-lg bg-[#121215] border border-white/5 text-[#A19E95] hover:text-[#F3E5AB] hover:border-[#D4AF37]/40 transition-all"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-lg bg-[#121215] border border-white/5 text-[#A19E95] hover:text-[#F3E5AB] hover:border-[#D4AF37]/40 transition-all"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="p-2.5 rounded-lg bg-[#121215] border border-white/5 text-[#A19E95] hover:text-[#F3E5AB] hover:border-[#D4AF37]/40 transition-all"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Quick Nav Links Strip */}
        <div className="py-8 flex flex-wrap justify-center gap-x-6 gap-y-2 border-b border-white/5 text-xs font-mono">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#F3E5AB] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left text-[#7A7770]">
            <p>© {CURRENT_YEAR} Mohamed Thoufhiq. Engineered with precision.</p>
            <p className="text-[11px] font-mono mt-0.5">
              Built with React 19, TypeScript, Tailwind CSS v4 & Framer Motion
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141418] border border-white/5 text-xs font-mono text-[#D4AF37] hover:bg-[#D4AF37]/15 hover:border-[#D4AF37]/40 transition-all"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
};
