import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: "up" | "scale";
  delay?: number;
}

export default function Reveal({ children, className, variant = "up", delay = 0 }: RevealProps) {
  const initial = variant === "scale" ? { opacity: 0, scale: 0.94 } : { opacity: 0, y: 28 };
  const animate = variant === "scale" ? { opacity: 1, scale: 1 } : { opacity: 1, y: 0 };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
