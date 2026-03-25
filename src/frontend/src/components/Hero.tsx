import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden"
      style={{
        backgroundImage: `url('https://picsum.photos/seed/luxury-fashion/1400/700')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      data-ocid="hero.section"
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs tracking-[0.35em] uppercase text-gold mb-4"
          >
            New Season Arrivals
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-tight uppercase tracking-wide mb-6"
            style={{ color: "oklch(0.72 0.12 78)" }}
          >
            Excellence
            <br />
            <span className="text-white">In Every</span>
            <br />
            Detail
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-white/80 text-sm mb-8 leading-relaxed tracking-wide"
          >
            Discover our curated selection of luxury watches, fine fragrances,
            premium footwear and distinguished clothing.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="px-10 py-4 text-xs tracking-[0.25em] uppercase font-medium transition-all hover:brightness-110 active:scale-95"
            style={{ backgroundColor: "oklch(0.72 0.12 78)", color: "white" }}
            data-ocid="hero.primary_button"
          >
            Shop Collection
          </motion.button>
        </div>
      </div>
    </section>
  );
}
