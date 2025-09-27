import { useEffect, useMemo, useState } from "react";

const OPTIONS = [
  { value: "light", label: "Light" },
  { value: "system", label: "Auto" },
  { value: "dark", label: "Dark" },
];

export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState("system");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "system";
    setTheme(saved);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (isDark) => root.classList.toggle("dark", isDark);

    if (theme === "light") apply(false);
    else if (theme === "dark") apply(true);
    else apply(mq.matches);

    localStorage.setItem("theme", theme);

    const onChange = (e) => theme === "system" && apply(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme]);

  const activeLabel = useMemo(() => OPTIONS.find((o) => o.value === theme)?.label ?? "Auto", [theme]);

  const containerClasses = [
    "flex items-center gap-2 rounded-2xl border border-lavender/60 bg-white/70 px-2 py-1 text-xs font-medium text-navy/80 shadow-sm backdrop-blur dark:border-lavender/60 dark:bg-surface/80 dark:text-lavender/80",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClasses}>
      <span className="hidden text-[0.65rem] uppercase tracking-[0.2em] text-peach sm:inline">
        Theme
      </span>
      <div
        className="inline-flex overflow-hidden rounded-xl border border-lavender/50 bg-white/80 text-[0.7rem] shadow-inner dark:border-lavender/60 dark:bg-surface"
        role="radiogroup"
        aria-label="Theme"
        aria-live="polite"
        aria-atomic="true"
      >
        {OPTIONS.map((option) => {
          const isActive = theme === option.value;
          const optionClasses = [
            "px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach sm:text-sm",
            isActive
              ? "bg-peach text-surface shadow-sm"
              : "text-navy/80 hover:text-peach dark:text-lavender/80 dark:hover:text-peach",
          ].join(" ");

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => setTheme(option.value)}
              className={optionClasses}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <span className="sr-only">{`Theme set to ${activeLabel}`}</span>
    </div>
  );
}