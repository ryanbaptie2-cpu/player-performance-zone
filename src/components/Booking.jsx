import { useState } from "react";
import { bookingSessionTypes, contact, buildWhatsappHref } from "../data/content";

const initialForm = {
  sessionType: bookingSessionTypes[0],
  name: "",
  email: "",
  phone: "",
  preferredTime: "",
  message: "",
};

export default function Booking() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function summaryLines() {
    return [
      `Session type: ${form.sessionType}`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Preferred day/time: ${form.preferredTime}`,
      "",
      form.message,
    ];
  }

  function handleSubmit(e) {
    e.preventDefault();

    const subject = `Booking Request — ${form.sessionType}`;
    const body = summaryLines().join("\n");

    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  }

  const whatsappHref = buildWhatsappHref(
    ["Hi, I'd like to book a session.", ...summaryLines()].join("\n")
  );

  return (
    <section id="book" className="py-16 border-t border-slate-800">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="font-heading font-black text-white text-3xl sm:text-4xl mb-3">
          Book Session
        </h2>
        <p className="text-slate-400 text-sm mb-10">
          Select your preferred session type below to start your journey.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-3">
              Select Session Type
            </label>
            <div className="flex flex-wrap gap-3">
              {bookingSessionTypes.map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => update("sessionType", type)}
                  className={`text-xs uppercase font-black tracking-[0.15em] px-5 py-3 rounded-full border transition-colors ${
                    form.sessionType === type
                      ? "bg-lime-400 text-slate-950 border-lime-400"
                      : "text-white border-slate-700 hover:border-slate-500"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Name"
              value={form.name}
              onChange={(v) => update("name", v)}
              required
            />
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => update("email", v)}
              required
            />
            <Field
              label="Phone"
              type="tel"
              value={form.phone}
              onChange={(v) => update("phone", v)}
            />
            <Field
              label="Preferred day / time"
              value={form.preferredTime}
              onChange={(v) => update("preferredTime", v)}
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-2">
              Message
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className="w-full rounded-2xl border border-slate-700 bg-slate-900/40 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none focus:border-lime-400 transition-colors"
              placeholder="Anything you'd like to add — player age, ability level, goals..."
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="bg-lime-400 text-slate-950 text-xs uppercase font-black tracking-[0.2em] px-7 py-4 rounded-full hover:bg-lime-300 transition-colors"
            >
              Request Booking (Email)
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase font-black tracking-[0.2em] text-white border border-slate-700 px-7 py-4 rounded-full hover:border-slate-500 transition-colors text-center"
            >
              Send Via WhatsApp
            </a>
          </div>

          {sent && (
            <p className="text-lime-400 text-sm">
              Your email app should now be open with your booking request pre-filled — send it
              to confirm.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", required = false }) {
  return (
    <div>
      <label className="block text-[10px] uppercase font-black tracking-[0.2em] text-slate-500 mb-2">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-slate-700 bg-slate-900/40 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none focus:border-lime-400 transition-colors"
      />
    </div>
  );
}
