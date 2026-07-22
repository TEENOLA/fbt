import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface LightboxProps {
  image: { src: string; alt: string } | null;
  onClose: () => void;
}

export default function Lightbox({ image, onClose }: LightboxProps) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-6"
          onClick={onClose}
        >
          <img src={image.src} alt={image.alt} className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl" />
          <button
            className="absolute top-6 right-6 text-white"
            aria-label="Close image"
            onClick={onClose}
          >
            <X className="w-8 h-8" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
