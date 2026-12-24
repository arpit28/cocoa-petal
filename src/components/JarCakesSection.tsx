import { MessageCircle } from "lucide-react";
import products from "../../data/products.json";

const WHATSAPP_NUMBER = "919571743479";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export default function JarCakesSection() {
  const data = products.jar_cakes;

  return (
    <section id="jar-cakes" className="py-12 md:py-20 scroll-mt-14 bg-white/30">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl text-cocoa">
            {data.title}
          </h2>
          <p className="text-base md:text-lg text-cocoa/80 leading-relaxed">
            {data.description}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-1/3 aspect-[4/5] relative rounded-3xl overflow-hidden shadow-xl shadow-cocoa/5 border border-cocoa/5">
            <img
              src="/images/jar_cakes/packaging.webp"
              alt="Assorted jar cakes showing layers of cream and cake in clear glass-like jars"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-sm font-medium italic opacity-90">
                {data.bestseller}
              </p>
            </div>
          </div>

          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.items.map((item) => (
              <div
                key={item.flavour}
                className="bg-white p-6 rounded-2xl border border-cocoa/5 shadow-sm hover:shadow-md transition-shadow flex justify-between items-center group"
              >
                <div className="space-y-1">
                  <h3 className="font-serif text-xl text-cocoa group-hover:text-rose transition-colors">
                    {item.flavour}
                  </h3>
                  {item.is_bestseller && (
                    <span className="inline-block bg-rose/10 text-rose text-[10px] uppercase tracking-widest font-bold py-1 px-2 rounded">
                      Bestseller
                    </span>
                  )}
                </div>
                <div className="text-2xl font-serif text-rose font-medium">
                  ₹{item.price}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <a
            href={waLink(`Hi Cocoa Petal, I'd like to order some Jar Cakes. Please share availability.`)}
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
