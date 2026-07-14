import { pillars } from "../data/content";

export default function Pillars() {
  return (
    <section id="pillars" className="py-16 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400 mb-3 text-center">
          The 4 Pillars Of Player Performance Zone
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <div className="font-heading font-black text-3xl text-lime-400 mb-4">
                0{i + 1}
              </div>
              <h3 className="font-heading font-bold text-white text-base uppercase tracking-wide mb-2">
                {pillar.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
