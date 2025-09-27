export default function MobileMenu({
  links = [],
  onNavigate,
  extra,
  open = false,
}) {
  return (
    <div
      id="mobile-menu"
      hidden={!open}
      aria-hidden={!open}
      className="md:hidden border-t border-lavender/30 bg-white/95 backdrop-blur dark:border-lavender/60 dark:bg-surface/90"
    >
      <div className="mx-auto flex w-[min(96%,26rem)] flex-col gap-4 px-4 py-4">
        <div className="grid gap-3">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={onNavigate}
              className="flex items-center justify-between rounded-2xl border border-lavender/40 bg-white/90 px-4 py-3 text-base font-medium text-navy/80 shadow-sm transition hover:border-peach hover:bg-peach/10 dark:border-lavender/60 dark:bg-surface dark:text-white dark:hover:border-peach/70 dark:hover:bg-peach/15"
            >
              <span>{l.name}</span>
              <span className="text-xs uppercase tracking-[0.25em] text-peach">
                Go
              </span>
            </a>
          ))}
        </div>
        {extra}
      </div>
    </div>
  );
}
