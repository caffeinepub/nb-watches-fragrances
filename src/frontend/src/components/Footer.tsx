import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { useState } from "react";

const FOOTER_LINKS = [
  {
    title: "Shop",
    links: [
      "Watches",
      "Fragrances",
      "Clothing",
      "Footwear",
      "Accessories",
      "New Arrivals",
    ],
  },
  {
    title: "Company",
    links: ["About Us", "Our Story", "Careers", "Press", "Sustainability"],
  },
  {
    title: "Customer Care",
    links: [
      "Contact Us",
      "Shipping & Returns",
      "Size Guide",
      "Gift Cards",
      "Store Locator",
    ],
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "Accessibility",
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-primary text-white" data-ocid="footer.section">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="md:col-span-2">
            <h2
              className="font-serif text-2xl uppercase tracking-widest mb-4"
              style={{ color: "oklch(0.72 0.12 78)" }}
            >
              NB
            </h2>
            <p className="text-white/60 text-xs leading-relaxed tracking-wide mb-6">
              Curating the finest watches, fragrances, footwear, and apparel for
              those who demand excellence in every detail.
            </p>

            {/* Newsletter */}
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/80 mb-3">
                Newsletter
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3 py-2.5 text-xs bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
                  data-ocid="footer.newsletter.input"
                />
                <button
                  type="button"
                  className="px-4 py-2.5 text-xs tracking-wider uppercase text-white"
                  style={{ backgroundColor: "oklch(0.72 0.12 78)" }}
                  onClick={() => setEmail("")}
                  data-ocid="footer.newsletter.submit_button"
                >
                  Subscribe
                </button>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4 mt-6">
              {[
                { Icon: Instagram, label: "Instagram" },
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "X / Twitter" },
                { Icon: Youtube, label: "YouTube" },
              ].map(({ Icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  className="text-white/50 hover:text-gold transition-colors"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs tracking-[0.25em] uppercase font-semibold mb-4 text-white">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <span className="text-xs text-white/50 hover:text-gold transition-colors tracking-wide cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs tracking-wide">
            © {new Date().getFullYear()} NB Watches & Fragrances. All rights
            reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
