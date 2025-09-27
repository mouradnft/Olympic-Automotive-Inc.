export default function MobileToggle({ open, setOpen }) {
  const label = open ? "Close menu" : "Open menu";

  return (
    <button
      className="md:hidden rounded-xl p-2 text-navy/80 transition hover:bg-peach/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach dark:text-white dark:hover:bg-white/10"
      onClick={() => setOpen((v) => !v)}
      aria-label={label}
      aria-expanded={open}
    >
      <span aria-hidden="true">{open ? "\u2715" : "\u2630"}</span>
    </button>
  );
}