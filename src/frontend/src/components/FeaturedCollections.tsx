import { motion } from "motion/react";
import { Category } from "../hooks/useQueries";

const COLLECTIONS = [
  { label: "Watches", category: Category.watches, seed: "watches-luxury" },
  {
    label: "Fragrances",
    category: Category.fragrances,
    seed: "perfume-bottle",
  },
  {
    label: "Men's Clothing",
    category: Category.clothing,
    seed: "mens-fashion",
  },
  { label: "Women's Wear", category: Category.clothing, seed: "women-fashion" },
  { label: "Footwear", category: Category.shoes, seed: "luxury-shoes" },
  {
    label: "Accessories",
    category: Category.accessories,
    seed: "accessories-luxury",
  },
];

interface FeaturedCollectionsProps {
  onCategorySelect: (cat: Category) => void;
}

export default function FeaturedCollections({
  onCategorySelect,
}: FeaturedCollectionsProps) {
  return (
    <section className="bg-white py-20 px-6" data-ocid="collections.section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.35em] uppercase text-gold mb-3">
            Explore
          </p>
          <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-widest text-primary">
            Featured Collections
          </h2>
          <div
            className="w-16 h-px mx-auto mt-4"
            style={{ backgroundColor: "oklch(0.72 0.12 78)" }}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {COLLECTIONS.map((col, i) => (
            <motion.button
              key={col.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => onCategorySelect(col.category)}
              className="relative group overflow-hidden aspect-[4/5] block w-full text-left"
              data-ocid={`collections.item.${i + 1}`}
            >
              <img
                src={`https://picsum.photos/seed/${col.seed}/600/750`}
                alt={col.label}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white font-serif text-lg uppercase tracking-widest">
                  {col.label}
                </p>
                <p
                  className="text-xs tracking-[0.25em] uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: "oklch(0.72 0.12 78)" }}
                >
                  Explore →
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
