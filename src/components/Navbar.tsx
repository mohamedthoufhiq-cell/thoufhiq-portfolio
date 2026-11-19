import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/portfolioData";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Hackathons", href: "#hackathons" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#090909]/90 backdrop-blur-md border-b border-[#D4AF37]/15 py-3.5 shadow-xl shadow-black/40"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 rounded-lg p-1"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#F3E5AB] via-[#D4AF37] to-[#AA7C11] p-[1.5px] shadow-sm shadow-[#D4AF37]/20 transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#0A0A0A] rounded-[7px] flex items-center justify-center">
                <span className="font-display font-bold text-base text-[#F3E5AB]">T.</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-wider text-base text-[#F5F3EF] group-hover:text-[#F3E5AB] transition-colors">
                THOUFHIQ<span className="text-[#D4AF37]">.</span>
              </span>
              <span className="text-[10px] tracking-widest text-[#A19E95] font-mono uppercase -mt-1">
                AI & Systems
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-[#A19E95] hover:text-[#F3E5AB] transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-[#D4AF37] after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3.5">
            <a
              href={profile.resumePath}
              download="Mohamed_Thoufhiq_Resume.pdf"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-[#E5C583] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 transition-all hover:border-[#D4AF37]/60"
            >
              <Download size={13} />
              Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-display font-semibold text-[#090909] bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#C5A059] hover:brightness-110 shadow-md shadow-[#D4AF37]/20 transition-all duration-300 hover:scale-[1.02]"
            >
              Let's Connect
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-[#141416] border border-[#262626] text-[#E5C583] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-[#0A0A0C]/95 backdrop-blur-xl border-b border-[#D4AF37]/20 p-6 shadow-2xl transition-all">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#D1CEBF] hover:text-[#F3E5AB] py-2 border-b border-[#1F1F24] flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={16} className="text-[#D4AF37]/60" />
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <a
                href={profile.resumePath}
                download="Mohamed_Thoufhiq_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-[#E5C583] bg-[#D4AF37]/15 border border-[#D4AF37]/35"
              >
                <Download size={15} />
                Download Resume (PDF)
              </a>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-[#090909] bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#C5A059]"
              >
                Get in Touch
                <ArrowUpRight size={15} />
              </a>

              <div className="flex items-center justify-center gap-4 pt-4 border-t border-[#1F1F24]">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-lg bg-[#151518] border border-[#2A2A30] text-[#A19E95] hover:text-[#F3E5AB]"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-lg bg-[#151518] border border-[#2A2A30] text-[#A19E95] hover:text-[#F3E5AB]"
                >
                  <FaLinkedin size={18} />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
