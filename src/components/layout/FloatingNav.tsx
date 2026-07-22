import { useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { useScrolled } from "@/hooks/useScrolled";
import MobileMenu from "./MobileMenu";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#catering", label: "Catering" },
  { href: "#contact", label: "Contact" },
];

export default function FloatingNav() {
  const scrolled = useScrolled(40);
  const { requestQuote } = useQuote();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-30 flex justify-center px-4">
        <motion.nav
          animate={{
            paddingTop: scrolled ? "0.4rem" : "0.6rem",
            paddingBottom: scrolled ? "0.4rem" : "0.6rem",
            boxShadow: scrolled
              ? "0 10px 34px rgba(26,26,26,0.14)"
              : "0 8px 30px rgba(26,26,26,0.08)",
          }}
          transition={{ duration: 0.3 }}
          className="glass-nav rounded-full px-3 md:px-2 flex items-center gap-1 md:gap-2 w-full max-w-5xl justify-between"
        >
          <a href="#top" className="flex items-center gap-2 pl-2 pr-1">
            <span className="w-8 h-8 rounded-full bg-cta flex items-center justify-center text-white font-display font-bold text-sm">
              FB
            </span>
            <span className="font-display text-lg font-bold hidden sm:inline">Funky B&T</span>
          </a>

          <div className="hidden lg:flex items-center gap-6 text-sm font-semibold px-4">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-cta transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => requestQuote()} className="btn-cta text-sm px-4 md:px-5 py-2.5">
              Request a Quote
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-full hover:bg-black/5"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} links={links} />
    </>
  );
}
