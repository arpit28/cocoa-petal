"use client";

import { useState } from "react";
import { MessageCircle, ZoomIn } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import products from "../../data/products.json";

const WHATSAPP_NUMBER = "919571743479";
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const images = [
  {
    src: "/images/custom_cakes/bow_cake.webp",
    alt: "Customised cake featuring an elegant red ribbon bow design",
  },
  {
    src: "/images/custom_cakes/book_cake.webp",
    alt: "Customised cake shaped like an open book with detailed decorations",
  },
  {
    src: "/images/custom_cakes/heart_anniversary.webp",
    alt: "Heart-shaped custom anniversary cake with delicate piping",
  },
];

export default function CustomCakesSection() {
  const data = products.customised_cakes;
  const [index, setIndex] = useState(-1);

  return (
    <section id="custom-cakes" className="py-12 md:py-20 scroll-mt-14 bg-white/30">
      <div className="container mx-auto px-4 space-y-10">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl text-cocoa">
            {data.title}
          </h2>
          <p className="text-base md:text-lg text-cocoa/80 leading-relaxed">
            {data.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={img.src}
              onClick={() => setIndex(idx)}
              className="group relative rounded-3xl overflow-hidden shadow-md border border-cocoa/5 cursor-pointer bg-white"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-cocoa/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white/90 text-cocoa font-medium px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-lg">
                  <ZoomIn className="w-4 h-4" /> View Photo
                </span>
              </div>
            </div>
          ))}
        </div>

        <Lightbox
          open={index >= 0}
          index={index}
          close={() => setIndex(-1)}
          slides={images.map((img) => ({ src: img.src, alt: img.alt }))}
        />

        <div className="bg-white p-8 md:p-12 rounded-[40px] border border-cocoa/5 shadow-xl shadow-cocoa/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-serif text-2xl text-cocoa">Have a specific design in mind?</h3>
            <p className="text-cocoa/70">
              Send us your reference photo on WhatsApp or Instagram for custom pricing.
            </p>
          </div>
          <a
            href={waLink(`Hi Cocoa Petal, I have a custom cake design reference picture to share.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-rose text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-rose/20 hover:bg-rose/90 transition-all duration-300 shrink-0"
          >
            <MessageCircle className="w-5 h-5" />
            Send Design on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
