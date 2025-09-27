export default function NavLink({ href, children, isActive = false }) {
  return (
    <a
      href={href}
      className={`group relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach ${
        isActive
          ? "text-peach"
          : "text-navy/80 hover:text-peach dark:text-lavender/80 dark:hover:text-peach"
      }`}
      aria-current={isActive ? "true" : undefined}
    >
      <span
        className={`absolute inset-0 -z-10 scale-95 rounded-full opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 ${
          isActive ? "bg-peach/30 opacity-100" : "bg-peach/15 dark:bg-peach/20"
        }`}
      />
      <span className="relative">{children}</span>
    </a>
  );
}
