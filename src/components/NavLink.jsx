export default function NavLink({ href, children }) {
  return (
    <a
      href={href}
      className="group relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-[#424769] transition-colors duration-200 hover:text-[#f9b17a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9b17a] dark:text-[#d5d8ff] dark:hover:text-[#f9b17a]"
    >
      <span className="absolute inset-0 -z-10 scale-95 rounded-full bg-[#f9b17a]/15 opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 dark:bg-[#f9b17a]/20" />
      <span className="relative">{children}</span>
    </a>
  );
}