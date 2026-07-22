import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export default function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  const { requestQuote } = useQuote();

  function handleQuoteClick() {
    onClose();
    requestQuote();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-40 bg-bg px-6 py-6 flex flex-col"
        >
          <div className="flex justify-between items-center mb-10">
            <span className="font-display text-2xl font-bold">Funky B&T</span>
            <button onClick={onClose} aria-label="Close menu" className="p-2 rounded-full hover:bg-black/5">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-6 text-2xl font-display font-semibold">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={onClose}>
                {link.label}
              </a>
            ))}
          </nav>
          <button onClick={handleQuoteClick} className="btn-cta text-center py-4 mt-10 text-base">
            Request a Quote
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
