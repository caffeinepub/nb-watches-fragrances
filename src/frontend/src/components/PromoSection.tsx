import { motion } from "motion/react";

export default function PromoSection() {
  return (
    <section className="bg-white py-8 px-6" data-ocid="promo.section">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* NB Living promo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group overflow-hidden h-64 md:h-80"
          >
            <img
              src="https://picsum.photos/seed/luxury-living/700/400"
              alt="NB Living"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p
                className="text-xs tracking-[0.35em] uppercase mb-2"
                style={{ color: "oklch(0.72 0.12 78)" }}
              >
                The Lifestyle
              </p>
              <h3 className="font-serif text-3xl uppercase tracking-widest text-white">
                NB Living
              </h3>
              <button
                type="button"
                className="mt-4 px-8 py-2.5 text-xs tracking-widest uppercase text-white border border-white/50 hover:border-gold hover:text-gold transition-colors"
                data-ocid="promo.nbliving_button"
              >
                Discover More
              </button>
            </div>
          </motion.div>

          {/* Journal promo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative group overflow-hidden h-64 md:h-80"
          >
            <img
              src="https://picsum.photos/seed/fashion-editorial/700/400"
              alt="Journal"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p
                className="text-xs tracking-[0.35em] uppercase mb-2"
                style={{ color: "oklch(0.72 0.12 78)" }}
              >
                Stories & Style
              </p>
              <h3 className="font-serif text-3xl uppercase tracking-widest text-white">
                Journal
              </h3>
              <button
                type="button"
                className="mt-4 px-8 py-2.5 text-xs tracking-widest uppercase text-white border border-white/50 hover:border-gold hover:text-gold transition-colors"
                data-ocid="promo.journal_button"
              >
                Read More
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
