import { MessageCircle } from "lucide-react";
import products from "../../data/products.json";

const WHATSAPP_NUMBER = "919571743479";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const images = [
  {
    src: "/images/chocolate_bouquets/single_mini.webp",
    alt: "Single mini chocolate bouquet wrapped beautifully",
    label: "Single Mini",
    price: 90
  },
  {
    src: "/images/chocolate_bouquets/double_mini.webp",
    alt: "Double mini chocolate bouquet with decorative wrapping",
    label: "Double Mini",
    price: 120
  },
  {
    src: "/images/chocolate_bouquets/medium.webp",
    alt: "Medium-sized chocolate arrangement",
    label: "Medium",
    price: 400
  },
  {
    src: "/images/chocolate_bouquets/large.webp",
    alt: "Large, opulent chocolate bouquet",
    label: "Large",
    price: 650
  }
];

export default function ChocolateBouquetsSection() {
  const data = products.chocolate_bouquets;

  return (
    <section id="chocolate-bouquets" className="py-12 md:py-20 scroll-mt-14 bg-white/30">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl text-cocoa">
            {data.title}
          </h2>
          <p className="text-base md:text-lg text-cocoa/80 leading-relaxed">
            {data.description}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {images.map((img) => (
            <div key={img.label} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-cocoa/5 flex flex-col group">
              <div className="relative aspect-[3/4] overflow-hidden bg-rose/5">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4 text-center space-y-1 flex-1 flex flex-col justify-center">
                <h3 className="font-serif text-lg text-cocoa">{img.label}</h3>
                <span className="font-serif text-xl text-rose font-medium">₹{img.price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href={waLink(`Hi Cocoa Petal, I'd like to order a Chocolate Bouquet. Please share options.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-rose text-white font-semibold py-4 px-10 rounded-full shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
