import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  Category,
  useAllProducts,
  useProductsByCategory,
} from "../hooks/useQueries";
import type { Product } from "../hooks/useQueries";

const CATEGORY_IMG_SEED: Record<Category, string> = {
  [Category.watches]: "watch",
  [Category.fragrances]: "perfume",
  [Category.clothing]: "fashion",
  [Category.shoes]: "shoes",
  [Category.accessories]: "accessories",
};

const SAMPLE_PRODUCTS: Product[] = [
  {
    name: "Royal Oak Chronograph",
    category: Category.watches,
    price: BigInt(125000),
    description: "Swiss-made precision timepiece",
    featured: true,
  },
  {
    name: "Oud Royale Parfum",
    category: Category.fragrances,
    price: BigInt(28500),
    description: "Rich oud and amber accord",
    featured: true,
  },
  {
    name: "Milano Dress Shoes",
    category: Category.shoes,
    price: BigInt(45000),
    description: "Hand-crafted Italian leather",
    featured: false,
  },
  {
    name: "Cashmere Blazer",
    category: Category.clothing,
    price: BigInt(62000),
    description: "Single-breasted luxury cashmere",
    featured: true,
  },
  {
    name: "Sapphire Cufflinks",
    category: Category.accessories,
    price: BigInt(18500),
    description: "Sterling silver with sapphire",
    featured: false,
  },
  {
    name: "Noir Intense EDP",
    category: Category.fragrances,
    price: BigInt(19500),
    description: "Bold dark woody fragrance",
    featured: false,
  },
  {
    name: "Pilot's Chronometer",
    category: Category.watches,
    price: BigInt(95000),
    description: "Aviation-inspired precision watch",
    featured: true,
  },
  {
    name: "Oxford Brogues",
    category: Category.shoes,
    price: BigInt(38000),
    description: "Classic English brogue detailing",
    featured: false,
  },
];

const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f", "g", "h"];

function formatPrice(price: bigint): string {
  const num = Number(price);
  if (num >= 100) return `$${(num / 100).toFixed(2)}`;
  return `$${num.toFixed(2)}`;
}

interface ProductsGridProps {
  activeCategory: Category | null;
  onAddToCart: () => void;
}

export default function ProductsGrid({
  activeCategory,
  onAddToCart,
}: ProductsGridProps) {
  const allQuery = useAllProducts();
  const categoryQuery = useProductsByCategory(activeCategory);

  const isLoading = activeCategory
    ? categoryQuery.isLoading
    : allQuery.isLoading;
  const rawProducts = activeCategory
    ? (categoryQuery.data ?? [])
    : (allQuery.data ?? []);
  const products =
    rawProducts.length > 0
      ? rawProducts
      : SAMPLE_PRODUCTS.filter(
          (p) => activeCategory === null || p.category === activeCategory,
        );

  const handleAddToCart = (productName: string) => {
    onAddToCart();
    toast.success(`Added "${productName}" to bag`);
  };

  return (
    <section className="bg-background py-20 px-6" data-ocid="products.section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.35em] uppercase text-gold mb-3">
            Our Selection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-widest text-primary">
            {activeCategory
              ? activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)
              : "Curated for Distinction"}
          </h2>
          <div
            className="w-16 h-px mx-auto mt-4"
            style={{ backgroundColor: "oklch(0.72 0.12 78)" }}
          />
        </div>

        {isLoading ? (
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            data-ocid="products.loading_state"
          >
            {SKELETON_KEYS.map((k) => (
              <div key={k} className="space-y-3">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="products.empty_state"
          >
            <p className="text-sm tracking-widest uppercase">
              No products found in this category
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            data-ocid="products.list"
          >
            {products.map((product, i) => (
              <motion.div
                key={`${product.name}-${product.category}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group bg-white"
                data-ocid={`products.item.${i + 1}`}
              >
                <div className="relative overflow-hidden aspect-[3/4]">
                  <img
                    src={`https://picsum.photos/seed/${CATEGORY_IMG_SEED[product.category]}-${i}/400/530`}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {product.featured && (
                    <div
                      className="absolute top-3 left-3 px-2 py-1 text-[10px] tracking-widest uppercase text-white"
                      style={{ backgroundColor: "oklch(0.72 0.12 78)" }}
                    >
                      Featured
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    {product.category}
                  </p>
                  <h3 className="text-sm font-medium text-primary mb-1 truncate">
                    {product.name}
                  </h3>
                  <p className="text-sm font-semibold text-primary mb-3">
                    {formatPrice(product.price)}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product.name)}
                    className="w-full py-2.5 text-[10px] tracking-[0.2em] uppercase bg-primary text-white flex items-center justify-center gap-2 hover:bg-primary/80 transition-colors active:scale-95"
                    data-ocid={`products.add_to_bag.${i + 1}`}
                  >
                    <ShoppingBag size={12} />
                    Add to Bag
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
