import { MessageCircle } from "lucide-react";
import products from "../../data/products.json";

const WHATSAPP_NUMBER = "919571743479";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export default function CookieTinsSection() {
  const data = products.cookie_tins;

  return (
    <section id="cookie-tins" className="py-12 md:py-20 scroll-mt-14 bg-white/30">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl text-cocoa">
            {data.title}
          </h2>
          <p className="text-base md:text-lg text-cocoa/80 leading-relaxed">
            {data.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-cocoa/5 border border-cocoa/5">
              <img
                src="/images/cookie_tins/tin.webp"
                alt="A premium cookie tin with Cocoa Petal branding"
                className="w-full aspect-[16/9] object-cover"
                loading="lazy"
              />
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-cocoa/5 border border-cocoa/5">
              <img
                src="/images/cookie_tins/small.webp"
                alt="Dark chocolate cookies arranged on a plate"
                className="w-full aspect-[16/9] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl shadow-cocoa/5 border border-cocoa/5 overflow-x-auto">
            <table className="w-full min-w-[400px] text-left">
              <thead>
                <tr className="border-b border-cocoa/10 text-xs sm:text-sm uppercase tracking-wider text-rose font-medium">
                  <th className="py-4 pr-4">Variety</th>
                  <th className="py-4 px-4 text-right">250g Tin</th>
                  <th className="py-4 px-4 text-right">500g Tin</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((item) => (
                  <tr
                    key={item.variety}
                    className="border-b border-cocoa/5 last:border-0 group"
                  >
                    <td className="py-4 pr-4 font-serif text-lg font-semibold group-hover:text-rose transition-colors">
                      {item.variety}
                    </td>
                    <td className="py-4 px-4 text-right text-lg font-medium">
                      ₹{item.prices["250g"]}
                    </td>
                    <td className="py-4 px-4 text-right text-lg font-medium">
                      ₹{item.prices["500g"]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-10 flex justify-start">
              <a
                href={waLink(`Hi Cocoa Petal, I'd like to order some Cookie Tins.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-rose text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Order Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
