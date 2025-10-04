export default function NavLink({ href, children, isActive = false }) {
  const base =
    "group relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-peach focus-visible:ring-offset-2 focus-visible:ring-offset-white text-inherit";
  const tone = isActive
    ? "opacity-100"
    : "opacity-80 hover:opacity-100";

  return (
    <a
      href={href}
      className={`${base} ${tone}`}
      aria-current={isActive ? "page" : undefined}
    >
      <span
        className={`absolute inset-0 -z-10 scale-95 rounded-full opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 ${
          isActive ? "bg-peach/30 opacity-100" : "bg-peach/15"
        }`}
      />
      <span className="relative hover-underline">{children}</span>
    </a>
  );
}


