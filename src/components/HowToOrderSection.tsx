import { Phone, MessageCircle } from "lucide-react";

export default function HowToOrderSection() {
  return (
    <section id="how-to-order" className="py-12 md:py-24 scroll-mt-14 bg-rose/5">
      <div className="container mx-auto px-4 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-cocoa">How to Order</h2>
          <p className="text-cocoa/70 text-lg">
            Ordering is simple. Follow these steps to get your freshly baked treats.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-cocoa/5 space-y-4 relative group">
            <div className="w-12 h-12 rounded-2xl bg-rose/10 flex items-center justify-center text-rose group-hover:scale-110 transition-transform">
              <span className="font-bold text-xl font-serif">1</span>
            </div>
            <h3 className="font-serif text-xl text-cocoa">Choose Your Treats</h3>
            <p className="text-cocoa/70 leading-relaxed">
              Browse our catalogue and pick your favourite cakes, jar cakes, brownies or hampers.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-cocoa/5 space-y-4 relative group">
            <div className="w-12 h-12 rounded-2xl bg-rose/10 flex items-center justify-center text-rose group-hover:scale-110 transition-transform">
              <span className="font-bold text-xl font-serif">2</span>
            </div>
            <h3 className="font-serif text-xl text-cocoa">Contact Us</h3>
            <p className="text-cocoa/70 leading-relaxed">
              Message us on WhatsApp or Instagram with your selection and preferred date.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-cocoa/5 space-y-4 relative group">
            <div className="w-12 h-12 rounded-2xl bg-rose/10 flex items-center justify-center text-rose group-hover:scale-110 transition-transform">
              <span className="font-bold text-xl font-serif">3</span>
            </div>
            <h3 className="font-serif text-xl text-cocoa">Confirm & Enjoy</h3>
            <p className="text-cocoa/70 leading-relaxed">
              We'll confirm availability and payment details. Your order will be ready as requested.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
