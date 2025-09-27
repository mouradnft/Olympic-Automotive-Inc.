export default function MobileMenu({ links = [], onNavigate, extra }) {
  return (
    <div className="md:hidden border-t border-[#d6d8ff]/40 bg-white/95 backdrop-blur dark:border-[#424769] dark:bg-[#1a1d34]/90">
      <div className="mx-auto flex w-[min(96%,26rem)] flex-col gap-4 px-4 py-4">
        <div className="grid gap-3">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              onClick={onNavigate}
              className="flex items-center justify-between rounded-2xl border border-[#d6d8ff]/50 bg-white/90 px-4 py-3 text-base font-medium text-[#424769] shadow-sm shadow-[#2d3250]/10 transition hover:border-[#f9b17a] hover:bg-[#f9b17a]/10 dark:border-[#424769] dark:bg-[#272b47] dark:text-[#f3f4ff] dark:hover:border-[#f9b17a]/70 dark:hover:bg-[#f9b17a]/15"
            >
              <span>{l.name}</span>
              <span className="text-xs uppercase tracking-[0.25em] text-[#f9b17a]">Go</span>
            </a>
          ))}
        </div>
        {extra}
      </div>
    </div>
  );
}