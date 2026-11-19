import { motion } from "framer-motion";
import { stats } from "../data/portfolioData";

export const StatsStrip = () => {
  return (
    <section className="relative z-10 border-y border-[#D4AF37]/15 bg-[#0C0C0E]/80 backdrop-blur-md py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col items-center text-center p-3 sm:p-4 rounded-xl hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold gold-gradient-text tracking-tight mb-1">
                {item.value}
              </span>
              <span className="text-sm sm:text-base font-semibold text-[#F5F3EF]">
                {item.label}
              </span>
              <span className="text-xs font-mono text-[#A19E95] mt-0.5">
                {item.sublabel}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
