export default function MobileToggle({ open, setOpen }) {
  const expanded = Boolean(open);
  const label = expanded ? "Close main menu" : "Open main menu";

  return (
    <button
      type="button"
      className="md:hidden rounded-xl p-2 text-inherit opacity-80 transition hover:bg-peach/20 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach"
      onClick={() => setOpen((v) => !v)}
      aria-label={label}
      aria-expanded={expanded}
      aria-controls="mobile-menu"
    >
      <span className="sr-only">Toggle menu</span>
      <span aria-hidden="true">{expanded ? "\u2715" : "\u2630"}</span>
    </button>
  );
}
