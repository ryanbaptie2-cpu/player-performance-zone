import { useEffect, useState } from "react";

const links = [
  { label: "Our Pillars", href: "#pillars" },
  { label: "Locations", href: "#locations" },
  { label: "Prices", href: "#pricing" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-100px 0px -70% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-heading font-extrabold tracking-tight text-white text-sm sm:text-base">
          PLAYER PERFORMANCE ZONE
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "true" : undefined}
              className={`text-[11px] uppercase font-bold tracking-[0.2em] transition-colors ${
                active === link.href ? "text-lime-400" : "text-slate-400 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            className="bg-lime-400 text-slate-950 text-[11px] uppercase font-black tracking-[0.2em] px-5 py-3 rounded-full hover:bg-lime-300 transition-colors"
          >
            Book Session
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block w-6 h-0.5 bg-white mb-1.5" />
          <span className="block w-6 h-0.5 bg-white mb-1.5" />
          <span className="block w-6 h-0.5 bg-white" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`text-xs uppercase font-bold tracking-[0.2em] ${
                active === link.href ? "text-lime-400" : "text-slate-400"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="bg-lime-400 text-slate-950 text-xs uppercase font-black tracking-[0.2em] px-5 py-3 rounded-full text-center"
          >
            Book Session
          </a>
        </div>
      )}
    </nav>
  );
}
