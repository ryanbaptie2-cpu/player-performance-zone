import { availability } from "../data/content";

export default function ComingSoon() {
  return (
    <section className="mt-[53px] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12">
          <span className="inline-block text-[10px] uppercase font-black tracking-[0.2em] text-slate-950 bg-lime-400 px-3 py-1.5 rounded-full mb-6">
            Coming Soon
          </span>
          <h2 className="font-heading font-black text-white text-2xl sm:text-3xl mb-3">
            Pre Season
            <br />
            Conditioning Programme
          </h2>
          <p className="text-slate-400 text-sm uppercase font-bold tracking-[0.15em]">
            Performance Focus For Season 2026/2027
          </p>

          <div className="mt-10 pt-10 border-t border-slate-800">
            <div className="mb-2">
              <div className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400">
                Weekly Availability
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-6">1 Hour Sessions Available</p>

            <div className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-4">
              Slots Available
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {availability.map((slot) => (
                <div
                  key={slot.day}
                  className={`rounded-2xl border p-4 text-center ${
                    slot.full
                      ? "border-slate-800 bg-slate-900/40"
                      : "border-lime-400/20 bg-lime-400/5"
                  }`}
                >
                  <div className="text-[10px] uppercase font-black tracking-[0.15em] text-white mb-2">
                    {slot.day}
                  </div>
                  <div
                    className={`text-xs font-bold ${
                      slot.full ? "text-slate-600" : "text-lime-400"
                    }`}
                  >
                    {slot.slot}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
