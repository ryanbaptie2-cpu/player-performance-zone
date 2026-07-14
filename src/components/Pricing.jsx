import { packages } from "../data/content";

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400 mb-3">
          Package Options
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-3xl p-8 flex flex-col ${
                pkg.highlight
                  ? "border-2 border-lime-400 bg-lime-400/5"
                  : "border border-slate-800 bg-slate-900/40"
              }`}
            >
              <h3 className="font-heading font-bold text-white text-lg uppercase tracking-wide mb-4">
                {pkg.name}
              </h3>
              <div className="font-heading font-black text-white text-4xl mb-1">
                {pkg.price}
              </div>
              <div className="text-[10px] uppercase font-black tracking-[0.15em] text-slate-500 mb-6">
                {pkg.unit}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                    <span className="text-lime-400 mt-0.5">▸</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#book"
                className={`text-center text-xs uppercase font-black tracking-[0.2em] px-6 py-4 rounded-full transition-colors ${
                  pkg.highlight
                    ? "bg-lime-400 text-slate-950 hover:bg-lime-300"
                    : "text-white border border-slate-700 hover:border-slate-500"
                }`}
              >
                Book Session
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
