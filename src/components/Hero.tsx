import { Phone, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919571743479";
const PHONE_PRIMARY = "+919571743479";

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Cocoa Petal, I'd like to know more about your cakes and desserts."
)}`;

export default function Hero() {
  return (
    <header className="relative bg-background overflow-hidden pt-20 md:pt-24 pb-12 md:pb-20">
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-10 scale-150">
        <img
          src="/images/cakes/one_pound.webp"
          alt=""
          className="w-full h-full object-cover blur-2xl"
        />
      </div>

      <div className="container mx-auto px-4 text-center space-y-6">
        <div className="flex flex-col items-center gap-4">
          <h1 className="font-serif text-5xl md:text-7xl font-extrabold tracking-tight">
            Cocoa Petal
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-rose">
            Where every little detail is made with love.
          </p>
          <span className="text-sm uppercase tracking-widest font-medium text-cocoa/60 bg-white/40 py-1.5 px-4 rounded-full border border-cocoa/10">
            Home bakery in Sri Ganganagar
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-cocoa text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-cocoa/20 hover:bg-cocoa/90 transition-all duration-300 min-w-[180px] justify-center min-h-[44px]"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp us
          </a>
          <a
            href={`tel:${PHONE_PRIMARY}`}
            className="flex items-center gap-2 bg-rose text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all duration-300 min-w-[180px] justify-center min-h-[44px]"
          >
            <Phone className="w-5 h-5" />
            Call
          </a>
        </div>
      </div>
    </header>
  );
}
