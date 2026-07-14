import { locations } from "../data/content";

export default function Locations() {
  return (
    <section id="locations" className="py-16 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-heading font-black text-white text-3xl sm:text-4xl mb-10">
          Our Locations
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {locations.map((loc) => (
            <div
              key={loc.area}
              className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8"
            >
              <div className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400 mb-3">
                {loc.area}
              </div>
              <p className="text-white font-heading font-bold text-xl">{loc.place}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
