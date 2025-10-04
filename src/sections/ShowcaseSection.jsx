// src/sections/ShowcaseSection.jsx
// A fancy, contrast-safe promo section: marquee logos + gradient cards + CTA.
// No external deps; pure Tailwind + a tiny CSS in index.css.

const HIGHLIGHTS = [
  {
    title: "Same-Day Service",
    desc: "Priority diagnostics & quick turnarounds for busy drivers.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
        <path d="M12 6v6l4 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    title: "2-Year Warranty",
    desc: "Parts & labor coverage honored across our network.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
        <path d="M12 3l7 4v5c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7l7-4z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "4.9\u2605 Rated", // (\u2605 star via unicode escape to avoid encoding issues)
    desc: "Trusted by drivers across the Puget Sound area.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
        <path d="M12 2l2.9 6 6.6.7-4.8 4.4 1.3 6.5L12 17.8 6 19.6l1.3-6.5-4.8-4.4 6.6-.7z" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
];

export default function ShowcaseSection({ className = "" }) {
  return (
    <section className={`relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 ${className}`}>
      {/* Title */}
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-peach">Recognized & trusted</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Your car, our craftsmanship
        </h2>
        <p className="mt-3 text-slate-600">
          Premium care, transparent pricing, and service you can feel on the road.
        </p>
      </div>

      {/* Marquee logos */}
      <div className="mt-10 overflow-hidden">
        <div className="marquee flex min-w-full items-center gap-10 opacity-70 hover:opacity-100">
          {["NAPA", "BOSCH", "Michelin", "Castrol", "Pirelli", "Brembo", "Bilstein"].map((brand) => (
            <div
              key={brand}
              className="flex h-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white/70 px-6 text-sm font-medium text-slate-700 backdrop-blur"
              aria-label={`${brand} partner`}
            >
              {brand}
            </div>
          ))}
        </div>
      </div>

      {/* Gradient highlight cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {HIGHLIGHTS.map((h, i) => (
          <article
            key={i}
            className="fancy-card group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/90 p-6 backdrop-blur"
          >
            {/* Glow/shine */}
            <div className="pointer-events-none absolute -inset-1 rounded-[1.7rem] bg-gradient-to-br from-peach/40 via-lavender/30 to-transparent opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative flex items-start gap-4">
              <div className="icon-blob flex h-11 w-11 items-center justify-center rounded-xl">
                <span className="text-navy">{h.icon}</span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900">{h.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{h.desc}</p>
              </div>
            </div>
            <div className="mt-5 h-px bg-gradient-to-r from-transparent via-slate-200/70 to-transparent" />
            <div className="relative mt-5 flex items-center gap-2 text-sm font-medium text-navy">
              Learn more
              <svg viewBox="0 0 24 24" className="icon-slide h-4 w-4" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}












