import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import ContactBar from "@/components/ContactBar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cocoa Petal | Home Bakery in Sri Ganganagar: Cakes, Jar Cakes, Brownies, Hampers",
  description:
    "Cocoa Petal is a home bakery in Sri Ganganagar, Rajasthan, making fresh cakes, desserts, and gifting treats with love for all your little celebrations and big moments.",
  keywords: [
    "home bakery",
    "cakes Sri Ganganagar",
    "jar cakes",
    "cookie tins",
    "brownies",
    "chocolate bouquets",
    "customised hampers",
  ],
  openGraph: {
    title: "Cocoa Petal | Home Bakery in Sri Ganganagar",
    description:
      "A home bakery making fresh treats for your little celebrations and big moments. Cakes, jar cakes, brownies and more in Sri Ganganagar.",
    url: "https://cocoapetal.in", // To be confirmed
    images: [
      {
        url: "/images/og-image.png", // To be generated
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable}`}
    >
      <body className="flex flex-col min-h-screen font-sans">
        {/* Meta Pixel placeholder:
          <script>
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';t=n.queue=[];v=b.createElement(e);v.async=!0;v.src="https://connect.facebook.net/en_US/fbevents.js";s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(v,s);}(window,document,'script');
            fbq('init', 'YOUR_META_PIXEL_ID_HERE');
            fbq('track', 'PageView');
          </script>
        */}
        <main className="flex-1">
          {children}
        </main>
        <ContactBar />
      </body>
    </html>
  );
}
