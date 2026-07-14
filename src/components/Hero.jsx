import { expertise, locationBadges } from "../data/content";

export default function Hero() {
  return (
    <header id="top" className="flex flex-col gap-8 mb-12 pt-32">
      <div className="max-w-6xl mx-auto w-full px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {locationBadges.map((badge) => (
              <span
                key={badge}
                className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400 border border-lime-400/30 bg-lime-400/10 px-3 py-1.5 rounded-full"
              >
                {badge}
              </span>
            ))}
          </div>

          <h1 className="font-heading font-black text-white text-4xl sm:text-5xl leading-[1.05] mb-6">
            Tailored Football
            <br />
            Performance Coaching
          </h1>

          <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-md">
            Professional technical training designed to elevate your individual skill,
            tactical awareness, and match confidence.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="#book"
              className="bg-lime-400 text-slate-950 text-xs uppercase font-black tracking-[0.2em] px-7 py-4 rounded-full hover:bg-lime-300 transition-colors"
            >
              Start Now
            </a>
            <a
              href="#pillars"
              className="text-xs uppercase font-black tracking-[0.2em] text-white border border-slate-700 px-7 py-4 rounded-full hover:border-slate-500 transition-colors"
            >
              Our Pillars
            </a>
          </div>

          <div className="border-t border-slate-800 pt-6">
            <div className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-3">
              Expertise & Experience
            </div>
            <ul className="space-y-2">
              {expertise.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <span className="text-lime-400 mt-0.5">▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1200"
              alt="Football player training on a pitch"
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width="1200"
              height="1500"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
