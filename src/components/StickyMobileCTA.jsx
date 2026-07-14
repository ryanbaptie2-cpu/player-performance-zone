import { useEffect, useState } from "react";
import { buildWhatsappHref } from "../data/content";

export default function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const bookSection = document.querySelector("#book");
    if (!bookSection) return;

    function onScroll() {
      const pastHero = window.scrollY > window.innerHeight * 0.6;
      const bookInView = bookSection.getBoundingClientRect().top < window.innerHeight;
      setVisible(pastHero && !bookInView);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2 p-3 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800">
        <a
          href={buildWhatsappHref("Hi! I'd like to enquire about a session.")}
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center text-xs uppercase font-black tracking-[0.15em] text-white border border-slate-700 px-4 py-3 rounded-full"
        >
          WhatsApp
        </a>
        <a
          href="#book"
          className="flex-1 text-center text-xs uppercase font-black tracking-[0.15em] bg-lime-400 text-slate-950 px-4 py-3 rounded-full"
        >
          Book Session
        </a>
      </div>
    </div>
  );
}
