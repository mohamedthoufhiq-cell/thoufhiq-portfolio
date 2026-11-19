import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Sparkles,
} from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SectionHeading } from "./SectionHeading";
import { profile } from "../data/portfolioData";

export const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formSent, setFormSent] = useState(false);

  const handleCopy = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      formState.subject || "Portfolio Inquiry from " + (formState.name || "Visitor")
    )}&body=${encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
    )}`;
    window.location.href = mailtoUrl;
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative bg-[#09090C]/90 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="10 — GET IN TOUCH"
          title="Have an Idea Worth Building?"
          subtitle="Open to software engineering and data science internships, hackathon collaborations, and technical discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Info & Channels */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 space-y-6">
              <h3 className="font-display text-2xl font-bold text-[#F5F3EF]">
                Let's start a conversation.
              </h3>
              <p className="text-sm text-[#A19E95] leading-relaxed">
                Whether discussing opportunities in backend systems, AI workflows, or algorithmic challenges, feel free to reach out directly.
              </p>

              {/* Email Card */}
              <div className="p-4 rounded-xl bg-[#141418] border border-white/5 flex items-center justify-between group hover:border-[#D4AF37]/35 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#8E8B83] uppercase block">Email Address</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-xs sm:text-sm font-semibold text-[#F5F3EF] hover:text-[#F3E5AB] transition-colors break-all"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.email, "email")}
                  className="p-2 rounded-lg bg-white/5 text-[#A19E95] hover:text-[#F3E5AB] hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? <Check size={16} className="text-[#84CC16]" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-xl bg-[#141418] border border-white/5 flex items-center justify-between group hover:border-[#D4AF37]/35 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#8E8B83] uppercase block">Direct Line</span>
                    <a
                      href={`tel:${profile.phone}`}
                      className="text-xs sm:text-sm font-semibold text-[#F5F3EF] hover:text-[#F3E5AB] transition-colors font-mono"
                    >
                      {profile.displayPhone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.phone, "phone")}
                  className="p-2 rounded-lg bg-white/5 text-[#A19E95] hover:text-[#F3E5AB] hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Copy Phone Number"
                >
                  {copiedPhone ? <Check size={16} className="text-[#84CC16]" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-xl bg-[#141418] border border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#8E8B83] uppercase block">Location</span>
                  <span className="text-xs sm:text-sm font-semibold text-[#F5F3EF]">
                    Tamil Nadu, India
                  </span>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-2">
                <span className="text-xs font-mono text-[#8E8B83] uppercase tracking-wider block mb-3">
                  Verified Social Channels:
                </span>
                <div className="flex gap-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 p-3 rounded-xl bg-[#141418] border border-white/5 hover:border-[#D4AF37]/35 text-[#F5F3EF] hover:text-[#F3E5AB] flex items-center justify-center gap-2 text-xs font-mono font-medium transition-all"
                  >
                    <FaLinkedin size={16} className="text-[#0077B5]" />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} className="text-[#A19E95]" />
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 p-3 rounded-xl bg-[#141418] border border-white/5 hover:border-[#D4AF37]/35 text-[#F5F3EF] hover:text-[#F3E5AB] flex items-center justify-center gap-2 text-xs font-mono font-medium transition-all"
                  >
                    <FaGithub size={16} />
                    <span>GitHub</span>
                    <ArrowUpRight size={13} className="text-[#A19E95]" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Composer */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/5 relative">
              <div className="flex items-center gap-2 text-xs font-mono text-[#E5C583] mb-4">
                <Sparkles size={14} className="text-[#D4AF37]" />
                <span>DIRECT MESSAGE COMPOSER</span>
              </div>

              <h3 className="font-display text-xl font-bold text-[#F5F3EF] mb-2">
                Send an Inquiry
              </h3>
              <p className="text-xs text-[#A19E95] mb-6">
                Fill out the fields below to launch a pre-formatted email directly in your default client.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#A19E95] uppercase mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Recruiter / Collaborator"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#141418] border border-white/10 text-sm text-[#F5F3EF] placeholder-[#595751] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A19E95] uppercase mb-1.5">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. name@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#141418] border border-white/10 text-sm text-[#F5F3EF] placeholder-[#595751] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#A19E95] uppercase mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Internship Opportunity / Collaboration"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#141418] border border-white/10 text-sm text-[#F5F3EF] placeholder-[#595751] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#A19E95] uppercase mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your project, role, or question..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#141418] border border-white/10 text-sm text-[#F5F3EF] placeholder-[#595751] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-gold-primary w-full py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Send size={15} />
                  <span>Send Message via Email Client</span>
                </button>

                {formSent && (
                  <p className="text-center text-xs font-mono text-[#84CC16]">
                    ✓ Opening email client with your pre-filled inquiry...
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
