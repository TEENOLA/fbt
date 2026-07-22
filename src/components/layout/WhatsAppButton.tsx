import { MessageCircle } from "lucide-react";
import { whatsappChatUrl } from "@/lib/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappChatUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Funky B&T on WhatsApp"
      className="fixed z-40 bottom-24 md:bottom-8 right-5 md:right-8 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
    >
      <MessageCircle className="text-white w-7 h-7" />
    </a>
  );
}
