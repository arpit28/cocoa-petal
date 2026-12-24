import { MessageCircle } from "lucide-react";
import products from "../../data/products.json";

const WHATSAPP_NUMBER = "919571743479";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export default function BrowniesSection() {
  const data = products.brownies;

  return (
    <section id="brownies" className="py-12 md:py-20 scroll-mt-14">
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
          <div className="relative rounded-[40px] overflow-hidden shadow-2xl shadow-cocoa/10 border border-cocoa/5">
            <img
              src="/images/brownies/assorted.webp"
              alt="An assorted box of gooey brownies with various toppings"
              className="w-full aspect-square object-cover"
              loading="lazy"
            />
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-6 py-4 rounded-3xl border border-rose/10 shadow-lg text-center">
              <span className="block text-xs uppercase tracking-widest text-rose font-bold mb-1">Box of 4</span>
              <span className="block font-serif text-3xl text-cocoa font-medium">₹{data.box_of_4_price}</span>
            </div>
          </div>

          <div className="space-y-8 md:pl-10">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl text-cocoa">Pick your flavours</h3>
              <div className="flex flex-wrap gap-3">
                {data.flavours.map((flavour) => (
                  <span
                    key={flavour}
                    className="bg-white px-5 py-3 rounded-full border border-cocoa/10 text-cocoa font-medium shadow-sm hover:border-rose/30 hover:bg-rose/5 transition-all cursor-default"
                  >
                    {flavour}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href={waLink(`Hi Cocoa Petal, I'd like to order a box of 4 brownies. I'm interested in these flavours: ${data.flavours.join(", ")}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-rose text-white font-semibold py-4 px-10 rounded-full shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Build your box
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
