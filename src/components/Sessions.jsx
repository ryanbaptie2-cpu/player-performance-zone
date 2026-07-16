import { sessionTypes } from "../data/content";

export default function Sessions() {
  return (
    <section className="mt-4 py-16 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <div className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400 mb-3">
              Ready To Play?
            </div>
            <h2 className="font-heading font-black text-white text-3xl sm:text-4xl">
              Contact Us
            </h2>
          </div>
          <a
            href="#book"
            className="text-xs uppercase font-black tracking-[0.2em] text-white border border-slate-700 px-6 py-3 rounded-full hover:border-slate-500 transition-colors self-start sm:self-auto"
          >
            Inquire About Availability
          </a>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {sessionTypes.map((session) => (
            <div
              key={session.number}
              className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-heading font-black text-5xl text-slate-800">
                  {session.number}
                </span>
                <div className="text-right">
                  <div className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400">
                    {session.tag}
                  </div>
                  <div className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-500">
                    {session.tagline}
                  </div>
                </div>
              </div>
              <h3 className="font-heading font-bold text-white text-xl mb-2">
                {session.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{session.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
