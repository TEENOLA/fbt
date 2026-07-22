import { useState } from "react";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { whatsappChatUrl, RESTAURANT_PHONE_DISPLAY } from "@/lib/whatsapp";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubscribed(true);
    e.currentTarget.reset();
  }

  return (
    <footer className="bg-heading text-white px-5 md:px-10 pt-20 pb-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-9 h-9 rounded-full bg-cta flex items-center justify-center font-display font-bold">
              FB
            </span>
            <span className="font-display text-xl font-bold">Funky B&T</span>
          </div>
          <p className="text-white/60 text-sm max-w-xs">
            Small chops, grills, Nigerian meals and catering — made in Gbagada, served across Lagos.
          </p>
          <div className="flex gap-3 mt-6">
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-cta transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-cta transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={whatsappChatUrl()}
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-cta transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="font-semibold mb-4">Quick Links</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#menu" className="hover:text-white">Menu</a></li>
            <li><a href="#gallery" className="hover:text-white">Gallery</a></li>
            <li><a href="#catering" className="hover:text-white">Catering</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-4">Services</p>
          <ul className="space-y-2 text-sm text-white/70">
            <li>Small Chops</li>
            <li>Nigerian Meals</li>
            <li>Grills</li>
            <li>Event & Corporate Catering</li>
            <li>Food Delivery</li>
            <li>Dine-in & Takeout</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold mb-4">Newsletter</p>
          <p className="text-white/60 text-sm mb-4">Menu drops and catering offers, once in a while.</p>
          {subscribed ? (
            <p className="text-sm font-semibold text-accent">Subscribed ✓</p>
          ) : (
            <form className="flex gap-2" onSubmit={handleNewsletter}>
              <input
                type="email"
                required
                placeholder="Email address"
                className="flex-1 rounded-full px-4 py-2.5 text-sm text-heading"
              />
              <button className="btn-cta px-4 py-2.5 text-sm">Join</button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between text-xs text-white/50 gap-2">
        <p>© {new Date().getFullYear()} Funky B&T. All rights reserved.</p>
        <p>G9XH+9F6, 1 Ajidagan Street, Gbagada, Lagos · {RESTAURANT_PHONE_DISPLAY}</p>
      </div>
    </footer>
  );
}
