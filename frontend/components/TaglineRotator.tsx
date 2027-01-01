"use client";

import { useEffect, useState } from "react";
import { taglines } from "@/lib/site";

export default function TaglineRotator() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % taglines.length);
        setVisible(true);
      }, 300);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5">
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
      <p
        className={`text-sm font-medium text-gold transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        role="status"
      >
        {taglines[index]}
      </p>
    </div>
  );
}
