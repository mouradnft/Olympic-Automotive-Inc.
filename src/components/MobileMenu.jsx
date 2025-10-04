export default function MobileMenu({
  links = [],
  onNavigate,
  extra = null,
  open = false,
}) {
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      aria-hidden={!open}
      className="md:hidden border-t border-lavender/30 bg-white/95 backdrop-blur"
    >
      <div className="mx-auto flex w-[min(96%,26rem)] flex-col gap-4 px-4 py-4">
        <div className="grid gap-3">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={onNavigate}
              className="flex items-center justify-between rounded-2xl border border-lavender/40 bg-white px-4 py-3 text-base font-medium text-slate-700 shadow-sm transition hover:-translate-y-[2px] hover:border-peach hover:bg-peach/10"
            >
              <span>{l.name}</span>
              <span className="text-xs uppercase tracking-[0.25em] text-peach">
                Go
              </span>
            </a>
          ))}
        </div>

        <a
          href="https://www.google.com/maps/place/Olympic+Automotive+Inc./@47.8758938,-122.2793954,16z/data=!4m6!3m5!1s0x5490041436f7edc9:0x1cbe2130e53f0c6!8m2!3d47.8758902!4d-122.2768205!16s%2Fg%2F1tp0dc98?entry=ttu&g_ep=EgoyMDI1MDkzMC4wIKXMDSoASAFQAw%3D%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between rounded-2xl border border-lavender/40 bg-white px-4 py-3 text-base font-medium text-slate-700 shadow-sm transition hover:-translate-y-[2px] hover:border-peach hover:bg-peach/10"
          data-analytics="cta-mobile-map"
          aria-label="Open Google Maps location (opens in a new tab)"
          title="Open Google Maps location"
        >
          <span>Location</span>
          <span className="text-xs uppercase tracking-[0.25em] text-peach">Map</span>
        </a>
        {extra}
      </div>
    </div>
  );
}






