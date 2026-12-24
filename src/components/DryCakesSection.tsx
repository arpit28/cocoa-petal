import { MessageCircle } from "lucide-react";
import products from "../../data/products.json";

const WHATSAPP_NUMBER = "919571743479";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export default function DryCakesSection() {
  const data = products.dry_cakes;

  return (
    <section id="dry-cakes" className="py-12 md:py-20 scroll-mt-14">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl text-cocoa">
            {data.title}
          </h2>
          <p className="text-base md:text-lg text-cocoa/80 leading-relaxed">
            {data.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-cocoa/5">
              <img
                src="/images/dry_cakes/small.webp"
                alt="A small loaf-sized dry cake"
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur text-center py-2 font-serif text-lg text-cocoa">
                Small (₹{data.prices.small})
              </span>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-cocoa/5">
              <img
                src="/images/dry_cakes/big.webp"
                alt="A larger tea-time dry cake"
                className="w-full aspect-square object-cover"
                loading="lazy"
              />
              <span className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur text-center py-2 font-serif text-lg text-cocoa">
                Big (₹{data.prices.big})
              </span>
            </div>
          </div>

          <div className="bg-rose/5 p-8 md:p-10 rounded-[40px] border border-rose/10 space-y-6">
            <h3 className="font-serif text-2xl text-cocoa">Available Flavours</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
              {data.varieties.map((flavour) => (
                <div key={flavour} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose shrink-0" />
                  <span className="text-lg text-cocoa/90 font-medium">{flavour}</span>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <a
                href={waLink(`Hi Cocoa Petal, I'd like to order a dry cake. Which flavours are available today?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-rose text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Check availability
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
