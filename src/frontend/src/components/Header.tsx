import { Badge } from "@/components/ui/badge";
import { Search, ShoppingBag, User } from "lucide-react";

interface HeaderProps {
  cartCount: number;
}

export default function Header({ cartCount }: HeaderProps) {
  return (
    <header className="bg-white border-b border-border py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left spacer */}
        <div className="w-32 hidden md:block" />

        {/* Center brand */}
        <div className="flex items-center gap-3">
          <img
            src="/assets/generated/nb-logo-transparent.dim_200x200.png"
            alt="NB Logo"
            className="w-12 h-12 object-contain"
          />
          <div className="text-center">
            <h1
              className="font-serif text-xl tracking-[0.2em] uppercase text-primary leading-none"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              NB Watches & Fragrances
            </h1>
            <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mt-0.5">
              Luxury · Style · Distinction
            </p>
          </div>
        </div>

        {/* Right icons */}
        <div
          className="flex items-center gap-5 w-auto md:w-32 justify-end"
          data-ocid="header.panel"
        >
          <button
            type="button"
            className="text-primary hover:text-gold transition-colors"
            aria-label="Search"
            data-ocid="header.search_input"
          >
            <Search size={20} />
          </button>
          <button
            type="button"
            className="text-primary hover:text-gold transition-colors"
            aria-label="Account"
            data-ocid="header.account_button"
          >
            <User size={20} />
          </button>
          <button
            type="button"
            className="relative text-primary hover:text-gold transition-colors"
            aria-label={`Cart, ${cartCount} items`}
            data-ocid="header.cart_button"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <Badge
                className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-[10px] bg-gold text-white border-0"
                data-ocid="header.cart_badge"
              >
                {cartCount}
              </Badge>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
