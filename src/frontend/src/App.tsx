import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import FeaturedCollections from "./components/FeaturedCollections";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import ProductsGrid from "./components/ProductsGrid";
import PromoSection from "./components/PromoSection";
import type { Category } from "./hooks/useQueries";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);

  const addToCart = () => setCartCount((c) => c + 1);

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={cartCount} />
      <NavBar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <main>
        <Hero />
        <FeaturedCollections onCategorySelect={setActiveCategory} />
        <ProductsGrid activeCategory={activeCategory} onAddToCart={addToCart} />
        <PromoSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
