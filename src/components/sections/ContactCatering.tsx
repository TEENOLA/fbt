import { useEffect, useState } from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { useQuote } from "@/context/QuoteContext";
import { services } from "@/data/services";
import { RESTAURANT_PHONE_DISPLAY } from "@/lib/whatsapp";

export default function ContactCatering() {
  const { requestedService, requestedNote, clearRequest } = useQuote();
  const [service, setService] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill the form when someone clicks "Enquire" on a dish or package
  // elsewhere on the site. No cards, no popups — just a scroll + pre-fill.
  useEffect(() => {
    if (requestedService) setService(requestedService);
    if (requestedNote) setNotes(requestedNote);
  }, [requestedService, requestedNote]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
    setService("");
    setNotes("");
    clearRequest();
  }

  return (
    <section id="contact" className="px-5 md:px-10 max-w-6xl mx-auto py-20">
      <div className="grid lg:grid-cols-2 gap-12">
        <Reveal>
          <p className="eyebrow mb-3">Get In Touch</p>
          <h2 className="font-display font-bold text-4xl mb-3">Request a Quote</h2>
          <p className="text-body mb-6 max-w-md">
            Tell us what you're after and we'll come back to you on WhatsApp or phone with
            pricing and availability — no payment or order is taken on this site.
          </p>
          <form className="space-y-4 bg-white rounded-3xl p-6 md:p-8 shadow-lg" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-semibold block mb-1.5" htmlFor="service">
                What are you interested in?
              </label>
              <select
                id="service"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-black/10 px-3 py-2.5 bg-bg"
              >
                <option value="">Select a service</option>
                {services.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold block mb-1.5" htmlFor="guestCount">
                  Guest Count <span className="text-body font-normal">(if applicable)</span>
                </label>
                <input
                  id="guestCount"
                  type="number"
                  min={1}
                  placeholder="e.g. 50"
                  className="w-full rounded-xl border border-black/10 px-3 py-2.5 bg-bg"
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-1.5" htmlFor="eventDate">
                  Date Needed <span className="text-body font-normal">(if applicable)</span>
                </label>
                <input
                  id="eventDate"
                  type="date"
                  className="w-full rounded-xl border border-black/10 px-3 py-2.5 bg-bg"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-semibold block mb-1.5" htmlFor="venue">
                  Venue / Delivery Address <span className="text-body font-normal">(optional)</span>
                </label>
                <input
                  id="venue"
                  placeholder="Venue or address"
                  className="w-full rounded-xl border border-black/10 px-3 py-2.5 bg-bg"
                />
              </div>
              <div>
                <label className="text-sm font-semibold block mb-1.5" htmlFor="budget">
                  Budget (₦) <span className="text-body font-normal">(optional)</span>
                </label>
                <input
                  id="budget"
                  placeholder="Approximate budget"
                  className="w-full rounded-xl border border-black/10 px-3 py-2.5 bg-bg"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold block mb-1.5" htmlFor="notes">
                Additional Notes
              </label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Menu preferences, allergies, setup needs..."
                className="w-full rounded-xl border border-black/10 px-3 py-2.5 bg-bg"
              />
            </div>
            <button type="submit" className="btn-cta w-full py-3.5">
              Send Enquiry
            </button>
            {submitted && (
              <p className="text-sm text-center text-cta font-semibold">
                Thanks! We'll reach out shortly to confirm details.
              </p>
            )}
          </form>
        </Reveal>

        <Reveal>
          <p className="eyebrow mb-3">Visit or Call</p>
          <h2 className="font-display font-bold text-4xl mb-6">Find Us</h2>
          <div className="rounded-3xl overflow-hidden shadow-lg mb-6 h-64">
            <iframe
              title="Funky B&T location map"
              className="w-full h-full border-0"
              src="https://www.google.com/maps?q=G9XH%2B9F6+Gbagada+Lagos&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-cta mt-0.5" />
              G9XH+9F6, 1 Ajidagan Street, Gbagada, Lagos
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-cta" />
              <a href="tel:+2347063360447" className="font-semibold hover:text-cta">
                {RESTAURANT_PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-cta mt-0.5" />
              <span>
                Mon–Sat: 9:00am – 10:00pm
                <br />
                Sunday: 11:00am – 9:00pm
              </span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
