import { useState } from "react";
import { Star } from "lucide-react";
import { menuItems, menuCategories, chefsPick } from "@/data/menu";
import MenuCard from "@/components/ui/MenuCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function SignatureMenu() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof menuCategories)[number]>("All");

  const filtered = menuItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <section id="menu" className="px-5 md:px-10 max-w-7xl mx-auto py-24">
      <div className="mb-4">
        <SectionHeading eyebrow="Our Kitchen" title="The Signature Menu" />
      </div>

      {/* <Reveal className="flex justify-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-md">
          <Star className="w-4 h-4 text-accent" />
          <span className="text-sm font-semibold">Chef's Pick of the Week:</span>
          <span className="text-sm font-bold text-cta">{chefsPick}</span>
        </div>
      </Reveal> */}

      <Reveal className="flex gap-3 flex-wrap justify-center mb-12">
        {menuCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`chip px-4 py-2.5 rounded-full transition-colors ${
              activeCategory === cat ? "bg-heading text-white" : "bg-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </Reveal>

      <div className="masonry columns-1 sm:columns-2 lg:columns-3 gap-6">
        {filtered.map((item, idx) => (
          <MenuCard key={item.id} item={item} tall={idx % 3 === 1} />
        ))}
      </div>
    </section>
  );
}
