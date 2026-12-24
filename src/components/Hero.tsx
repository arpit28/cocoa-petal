import { Phone, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919571743479";
const PHONE_PRIMARY = "+919571743479";
const INSTAGRAM = "https://www.instagram.com/cocoa__petal/";
const FACEBOOK = "https://www.facebook.com/share/1A2uD53J3b/";

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Cocoa Petal, I'd like to know more about your cakes and desserts."
)}`;

export default function Hero() {
  return (
    <header className="relative bg-background overflow-hidden pt-20 md:pt-24 pb-12 md:pb-20">
      {/* Top Right Social Icons */}
      <div className="absolute top-4 right-4 md:top-6 md:right-8 flex items-center gap-3 z-20">
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform"
          aria-label="Follow us on Instagram"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
        <a
          href={FACEBOOK}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform"
          aria-label="Follow us on Facebook"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </a>
      </div>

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
