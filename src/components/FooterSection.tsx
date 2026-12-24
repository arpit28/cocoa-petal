import { Phone, MessageCircle } from "lucide-react";

const PRIMARY_NUM = "91957174            </a>
          </div>

          {/* Added Facebook Icon */}
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose transition-colors"
            aria-label="Follow us on Facebook"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="space-y-6">79";
const INSTAGRAM = "https://www.instagram.com/cocoa__petal/";
const FACEBOOK = "https://www.facebook.com/share/1A2uD53J3b/";

const InstagramIcon = () => (
  <svg
    className="w-5 h-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function FooterSection() {
  return (
    <footer id="contact" className="bg-cocoa text-white/90 pt-16 pb-28 md:pb-16 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl text-white">Cocoa Petal</h2>
            <p className="max-w-xs leading-relaxed opacity-70">
              Freshly baked home treats in Sri Ganganagar, Rajasthan.
              Making your little celebrations and big moments sweeter.
            </p>
            <div className="flex gap-4">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600 text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="Follow us on Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="Follow us on Facebook"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${PRIMARY_NUM}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose transition-colors"
                aria-label="Message us on WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href={`tel:+${PRIMARY_NUM}`}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose transition-colors"
                aria-label="Call us"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-xl text-white">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-8 opacity-70">
              <li><a href="#cakes" className="hover:text-rose transition-colors">Cakes</a></li>
              <li><a href="#jar-cakes" className="hover:text-rose transition-colors">Jar Cakes</a></li>
              <li><a href="#dry-cakes" className="hover:text-rose transition-colors">Dry Cakes</a></li>
              <li><a href="#cookie-tins" className="hover:text-rose transition-colors">Cookie Tins</a></li>
              <li><a href="#brownies" className="hover:text-rose transition-colors">Brownies</a></li>
              <li><a href="#custom-hampers" className="hover:text-rose transition-colors">Hampers</a></li>
              <li><a href="#about" className="hover:text-rose transition-colors">About</a></li>
              <li><a href="#how-to-order" className="hover:text-rose transition-colors">How to Order</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-xs opacity-40">
          <p>© {new Date().getFullYear()} Cocoa Petal. All Rights Reserved.</p>
          <p className="mt-1">Sri Ganganagar, Rajasthan</p>
        </div>
      </div>
    </footer>
  );
}
