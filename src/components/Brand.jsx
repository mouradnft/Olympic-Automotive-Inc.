export default function Brand({ href = "#home", children = "Olympic Automotive Inc." }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 font-semibold tracking-tight text-[#1b1f3b] transition-colors hover:text-[#f9b17a] dark:text-[#f3f4ff]"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#676f9d]/60 bg-white/80 text-sm font-bold uppercase text-[#424769] shadow-sm transition-all group-hover:scale-105 group-hover:shadow-md dark:border-[#424769] dark:bg-[#2d3250]/80 dark:text-[#f9b17a]">
        OA
      </span>
      <span className="text-lg sm:text-xl">{children}</span>
    </a>
  );
}