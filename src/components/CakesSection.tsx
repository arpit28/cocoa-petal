import { MessageCircle } from "lucide-react";
import products from "../../data/products.json";

const WHATSAPP_NUMBER = "919571743479";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const images = [
  {
    src: "/images/cakes/bento.webp",
    alt: "A bento-sized chocolate cake with fresh strawberries and cream decorations",
    label: "Bento",
  },
  {
    src: "/images/cakes/one_pound.webp",
    alt: "A one-pound red velvet cake with red floral decorations on a white cake stand",
    label: "1 Pound",
  },
  {
    src: "/images/cakes/two_pound.webp",
    alt: "A two-pound cake with pink floral and chocolate decorations",
    label: "2 Pound",
  },
];

export default function CakesSection() {
  const cakes = products.cakes;

  return (
    <section id="cakes" className="py-12 md:py-20 scroll-mt-14">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl text-cocoa">
            {cakes.title}
          </h2>
          <p className="text-base md:text-lg text-cocoa/80 leading-relaxed">
            {cakes.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((img) => (
            <div key={img.label} className="relative rounded-2xl overflow-hidden shadow-sm border border-cocoa/5">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full aspect-[3/4] object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <span className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur text-center py-2 font-serif text-lg text-cocoa">
                {img.label}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-white p-6 md:p-8 shadow-xl shadow-cocoa/5 border border-cocoa/5 overflow-x-auto">
          <table className="w-full min-w-[500px] text-left">
            <thead>
              <tr className="border-b border-cocoa/10 text-sm uppercase tracking-wider text-rose font-medium">
                <th className="py-4 pr-4">Flavour</th>
                <th className="py-4 px-4 text-right">Bento</th>
                <th className="py-4 px-4 text-right">1 Pound</th>
                <th className="py-4 px-4 text-right">2 Pound</th>
              </tr>
            </thead>
            <tbody>
              {cakes.items.map((item: any) => (
                <tr
                  key={item.flavours.join(", ")}
                  className="border-b border-cocoa/5 last:border-0 group"
                >
                  <td className="py-4 pr-4 font-serif text-lg font-semibold group-hover:text-rose transition-colors">
                    {item.flavours.join(", ")}
                  </td>
                  <td className="py-4 px-4 text-right text-lg font-medium">
                    ₹{item.prices.bento}
                  </td>
                  <td className="py-4 px-4 text-right text-lg font-medium">
                    ₹{item.prices.one_pound}
                  </td>
                  <td className="py-4 px-4 text-right text-lg font-medium text-cocoa/50">
                    {item.prices.two_pound === "—" ? "—" : `₹${item.prices.two_pound}`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-sm italic text-cocoa/60 font-medium">
            {cakes.note}
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <a
            href={waLink("Hi Cocoa Petal, I'd like to order a cake. Please share availability and customisation options.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-rose text-white font-semibold py-4 px-10 rounded-full shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all duration-300"
          >
            <MessageCircle className="w-5 h-5" />
            Enquire on WhatsApp
          </a>
          <span className="text-xs text-cocoa/40 uppercase tracking-widest">
            All photographs are for size reference only
          </span>
        </div>
      </div>
    </section>
  );
}
