import { Category } from "../hooks/useQueries";

const NAV_ITEMS: { label: string; category: Category | null }[] = [
  { label: "Collections", category: null },
  { label: "Watches", category: Category.watches },
  { label: "Fragrances", category: Category.fragrances },
  { label: "Accessories", category: Category.accessories },
  { label: "Clothing", category: Category.clothing },
  { label: "Shoes", category: Category.shoes },
];

interface NavBarProps {
  activeCategory: Category | null;
  onCategoryChange: (cat: Category | null) => void;
}

export default function NavBar({
  activeCategory,
  onCategoryChange,
}: NavBarProps) {
  return (
    <nav
      className="bg-primary text-white"
      aria-label="Product categories"
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto px-6">
        <ul className="flex items-center justify-center gap-0 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = item.category === activeCategory;
            return (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(item.category)}
                  className={`px-5 py-4 text-xs tracking-[0.2em] uppercase font-medium transition-colors whitespace-nowrap border-b-2 ${
                    isActive
                      ? "border-gold text-gold"
                      : "border-transparent text-white/80 hover:text-white hover:border-white/30"
                  }`}
                  data-ocid={`nav.${item.label.toLowerCase()}.tab`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
