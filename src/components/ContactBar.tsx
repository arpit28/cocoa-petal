"use client";

import { Phone, MessageCircle } from "lucide-react";

const PRIMARY_NUM = "919571743479";
const FACEBOOK = "https://www.facebook.com/share/1A2uD53J3b/";
const FACEBOOK = "https://www.facebook.com/share/1A2uD53J3b/";
const PHONE_PRIMARY = "+919571743479";
const INSTAGRAM = "https://www.instagram.com/cocoa__petal/";
const FACEBOOK = "https://www.facebook.com/share/1A2uD53J3b/";

export default function ContactBar() {
  const waLink = `https://wa.me/${PRIMARY_NUM}`;
  const telLink = `tel:${PHONE_PRIMARY}`;

  return (
    <>
      {/* Mobile Sticky Bottom Bar */}
      <nav
        aria-label="Quick contact options"
        className="fixed bottom-0 inset-x-0 z-50 flex md:hidden bg-white/95 backdrop-blur-md border-t border-cocoa/10 pb-[env(safe-area-inset-bottom)] shadow-2xl"
      >
        <div className="grid grid-cols-3 w-full">
          </a>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            <span className="text-[11px] font-medium">Facebook</span>
          </a>
            href={telLink}
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <Phone className="w-6 h-6 mb-1" />
            <span className="text-[11px] font-medium">Call</span>
          </a>
          </a>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            <span className="text-[11px] font-medium">Facebook</span>
          </a>
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-6 h-6 mb-1" />
            <span className="text-[11px] font-medium">WhatsApp</span>
          </a>
          </a>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            <span className="text-[11px] font-medium">Facebook</span>
          </a>
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span className="text-[11px] font-medium">Instagram</span>
          </a>

          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span className="text-[11px] font-medium">Facebook</span>
          </a>
        </div>
      </nav>

      {/* Desktop Floating WhatsApp */}
      </a>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-4 text-cocoa hover:bg-cocoa/5 transition-colors min-h-[44px]"
          >
            <svg className="w-6 h-6 mb-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            <span className="text-[11px] font-medium">Facebook</span>
          </a>
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="hidden md:flex fixed bottom-8 right-8 z-50 w-14 h-14 bg-cocoa text-white rounded-full shadow-xl hover:scale-110 hover:shadow-2xl transition-transform duration-300 items-center justify-center"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </>
  );
}
