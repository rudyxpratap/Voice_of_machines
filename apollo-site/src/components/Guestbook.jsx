import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

export default function Guestbook() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  async function fetchEntries() {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch("/api/guestbook");
      if (!res.ok) throw new Error(`API error ${res.status}`);
      const data = await res.json();
      setEntries(data.entries ?? []);
    } catch (err) {
      setLoadError("Mission archive offline — could not read the guestbook.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEntries();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!message.trim() || submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? `API error ${res.status}`);
      }
      const data = await res.json();
      setEntries((prev) => [data.entry, ...prev]);
      setName("");
      setMessage("");
    } catch (err) {
      setSubmitError(err.message || "Transmission failed — try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="guestbook" className="relative bg-space py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
        <SectionHeading
          eyebrow="Transmission Log"
          title="Sign the Guestbook"
          description="Leave a message in the mission archive. Stored on the server, outlasts the mission."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-16">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 flex flex-col gap-4 rounded-lg border border-white/10 bg-space p-6"
          >
            <div>
              <label
                htmlFor="gb-name"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-gray-400"
              >
                Callsign (optional)
              </label>
              <input
                id="gb-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={60}
                placeholder="e.g. Flight crew of Apollo 14"
                className="w-full rounded-sm border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-gold/60 focus:bg-white/10"
              />
            </div>
            <div>
              <label
                htmlFor="gb-message"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.3em] text-gray-400"
              >
                Message
              </label>
              <textarea
                id="gb-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={500}
                rows={5}
                required
                placeholder="One small step for your message…"
                className="w-full resize-none rounded-sm border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-600 outline-none transition-colors focus:border-gold/60 focus:bg-white/10"
              />
            </div>
            <button
              type="submit"
              disabled={submitting || !message.trim()}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {submitting ? "Transmitting…" : "Transmit"}
              <span aria-hidden="true" className="h-3 w-3">
                <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
            </button>
            {submitError && (
              <p className="text-xs text-red-400">{submitError}</p>
            )}
          </form>

          <div className="lg:col-span-3 flex flex-col gap-4">
            {loading && (
              <div className="rounded-sm border border-white/10 bg-lunar/40 p-6 text-xs uppercase tracking-[0.3em] text-gray-500">
                Receiving transmissions…
              </div>
            )}
            {!loading && loadError && (
              <div className="rounded-sm border border-red-500/30 bg-red-500/5 p-6 text-sm text-red-300">
                {loadError}
                <button
                  onClick={fetchEntries}
                  className="ml-4 underline underline-offset-4 hover:text-gold"
                >
                  Retry
                </button>
              </div>
            )}
            {!loading && !loadError && entries.length === 0 && (
              <div className="rounded-sm border border-white/10 bg-lunar/40 p-6 text-sm text-gray-400">
                No transmissions yet. Be the first.
              </div>
            )}
            {!loading && !loadError && entries.map((entry, i) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
                className="rounded-sm border border-white/10 bg-lunar/40 p-5 transition-colors hover:border-gold/40"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                    {entry.name}
                  </span>
                  <time
                    dateTime={entry.createdAt}
                    className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500"
                  >
                    {new Date(entry.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">
                  {entry.message}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
