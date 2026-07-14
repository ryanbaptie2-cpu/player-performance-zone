import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { contact, buildWhatsappHref } from "../data/content";

export default function ShareFooter() {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — no-op
    }
  }

  return (
    <>
      <section className="mt-20 py-16 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-10">
            <div className="bg-white rounded-2xl p-4 shrink-0">
              <QRCodeSVG value={shareUrl} size={140} fgColor="#020617" />
            </div>

            <div className="text-center sm:text-left">
              <div className="text-[10px] uppercase font-black tracking-[0.2em] text-lime-400 mb-3">
                Share Here
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
                Scan this QR code to quickly share Player Performance Zone with teammates,
                friends, or family.
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <button
                  onClick={copyLink}
                  className="bg-slate-800 border border-slate-700 text-white text-xs uppercase font-black tracking-[0.15em] px-6 py-3 rounded-full hover:border-slate-500 transition-colors"
                >
                  {copied ? "Link Copied" : "Share Link"}
                </button>
                <span className="text-[10px] uppercase font-black tracking-[0.15em] text-slate-500">
                  Scan To Visit
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="mt-12 pt-8 pb-10 border-t border-slate-800 max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-black tracking-[0.3em] text-slate-500"
      >
        <span>© 2026 Player Performance Zone</span>
        <div className="flex flex-wrap justify-center items-center gap-6">
          <a
            href="https://instagram.com/playerperformancezone"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            {contact.handle}
          </a>
          <a
            href={buildWhatsappHref("Hi! I'd like to enquire about a session.")}
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            WhatsApp
          </a>
          <a href={contact.phoneHref} className="hover:text-white transition-colors">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
            {contact.email}
          </a>
        </div>
      </footer>
    </>
  );
}
