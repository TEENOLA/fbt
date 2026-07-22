import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: "center" | "left";
  light?: boolean;
}

export default function SectionHeading({ eyebrow, title, align = "center", light }: SectionHeadingProps) {
  return (
    <Reveal className={align === "center" ? "text-center" : ""}>
      <p className={`eyebrow mb-3 ${light ? "text-accent" : ""}`}>{eyebrow}</p>
      <h2 className="font-display font-bold text-4xl md:text-6xl">{title}</h2>
    </Reveal>
  );
}
