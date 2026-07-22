import { reviews } from "@/data/reviews";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Reviews() {
  return (
    <section className="px-5 md:px-10 max-w-6xl mx-auto py-24">
      <div className="mb-16">
        <SectionHeading eyebrow="Kind Words" title="Customer Reviews" />
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review) => (
          <Reveal key={review.id}>
            <div
              className="relative bg-[#FFFDF7] rounded-2xl p-6 shadow-lg"
              style={{ transform: `rotate(${review.rotationDeg}deg)` }}
            >
              <span
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-[18px] h-[18px] rounded-full shadow-md"
                style={{
                  background: "radial-gradient(circle at 30% 30%, #ffffff, #F2A93B)",
                }}
              />
              <div className="text-accent mb-3">
                ★★★★<span className="opacity-30">★</span>
              </div>
              <p className="font-display text-lg italic mb-4">&ldquo;{review.text}&rdquo;</p>
              <p className="font-semibold text-sm">— {review.name}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
