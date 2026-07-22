import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faqs";
import Reveal from "@/components/ui/Reveal";

export default function FAQ() {
  return (
    <section className="px-5 md:px-10 max-w-3xl mx-auto py-16">
      <Reveal>
        <h3 className="font-display font-bold text-3xl mb-8 text-center">Frequently Asked Questions</h3>
      </Reveal>
      <div className="space-y-3">
        {faqs.map((faq) => (
          <Reveal key={faq.id}>
            <details className="group bg-white rounded-2xl shadow-sm overflow-hidden">
              <summary className="flex items-center justify-between px-5 py-4 font-semibold list-none cursor-pointer [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-4 text-sm text-body">{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
