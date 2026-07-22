import { useState } from "react";
import { galleryImages } from "@/data/gallery";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Lightbox from "@/components/ui/Lightbox";

export default function Gallery() {
  const [active, setActive] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="gallery" className="px-5 md:px-10 max-w-7xl mx-auto py-24">
      <div className="mb-14">
        <SectionHeading eyebrow="The Kitchen &amp; The Table" title="Food Gallery" />
      </div>
      <div className="masonry columns-2 md:columns-3 gap-4">
        {galleryImages.map((img) => (
          <Reveal key={img.id} variant="scale" className="masonry-item mb-4">
            <div className="overflow-hidden rounded-2xl cursor-pointer group" onClick={() => setActive(img)}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                  img.tall ? "h-72" : "h-52"
                }`}
              />
            </div>
          </Reveal>
        ))}
      </div>

      <Lightbox image={active} onClose={() => setActive(null)} />
    </section>
  );
}
