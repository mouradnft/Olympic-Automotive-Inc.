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
    "flex items-center gap-2 rounded-2xl border border-[#676f9d]/60 bg-white/70 px-2 py-1 text-xs font-medium text-[#424769] shadow-sm shadow-[#2d3250]/10 backdrop-blur dark:border-[#424769] dark:bg-[#2d3250]/80 dark:text-[#d5d8ff]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClasses}>
      <span className="hidden text-[0.65rem] uppercase tracking-[0.2em] text-[#f9b17a] sm:inline">
        Theme
      </span>
      <div
        className="inline-flex overflow-hidden rounded-xl border border-[#676f9d]/50 bg-white/80 text-[0.7rem] shadow-inner dark:border-[#424769] dark:bg-[#272b47]"
        role="radiogroup"
        aria-label="Theme"
        aria-live="polite"
        aria-atomic="true"
      >
        {OPTIONS.map((option) => {
          const isActive = theme === option.value;
          const optionClasses = [
            "px-2.5 py-1 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9b17a] sm:text-sm",
            isActive
              ? "bg-[#f9b17a] text-[#1b1f3b] shadow-sm shadow-[#f9b17a]/40"
              : "text-[#424769] hover:text-[#f9b17a] dark:text-[#d5d8ff] dark:hover:text-[#f9b17a]",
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