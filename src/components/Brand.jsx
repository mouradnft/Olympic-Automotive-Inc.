export default function Brand({
  href = "#home",
  children = "Olympic Automotive Inc.",
}) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 font-semibold tracking-tight text-navy transition-colors hover:text-peach dark:text-white"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-lavender/60 bg-white/80 text-sm font-bold uppercase text-navy/80 shadow-sm transition-all group-hover:scale-105 group-hover:shadow-md dark:border-lavender/60 dark:bg-surface/80 dark:text-peach">
        OA
      </span>
      <span className="text-lg sm:text-xl">{children}</span>
    </a>
  );
}
