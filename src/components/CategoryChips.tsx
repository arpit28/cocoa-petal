"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

const categories = [
  { label: "Cakes", id: "cakes" },
  { label: "Jar Cakes", id: "jar-cakes" },
  { label: "Dry Cakes", id: "dry-cakes" },
  { label: "Cookie Tins", id: "cookie-tins" },
  { label: "Brownies", id: "brownies" },
  { label: "Bouquets", id: "chocolate-bouquets" },
  { label: "Hampers", id: "custom-hampers" },
  { label: "Custom Cakes", id: "custom-cakes" },
];

export default function CategoryChips() {
  const [active, setActive] = useState("cakes");
  const refs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );

    Object.values(refs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Categories"
      className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-cocoa/5 py-2 md:py-3 overflow-x-auto"
    >
      <div className="flex gap-2 container mx-auto px-4 whitespace-nowrap">
        {categories.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={clsx(
              "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 min-h-[32px]",
              active === c.id
                ? "bg-cocoa text-white shadow-md"
                : "bg-white text-cocoa hover:bg-cocoa/5 border border-cocoa/10"
            )}
          >
            {c.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
