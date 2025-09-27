import { useEffect, useState } from "react";
import Brand from "./Brand";
import NavLink from "./NavLink";
import ThemeToggle from "./ThemeToggle";
import MobileToggle from "./MobileToggle";
import MobileMenu from "./MobileMenu";

export default function Navbar({
  brand = "Olympic Automotive Inc.",
  links = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ],
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClass = [
    "sticky top-0 z-50 border-b transition-all duration-300",
    scrolled
      ? "backdrop-blur bg-white/80 shadow-lg dark:bg-surface/90 border-lavender/30 dark:border-lavender/60"
      : "bg-white/40 dark:bg-surface/60 border-transparent",
  ].join(" ");

  return (
    <nav className={navClass}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Brand>{brand}</Brand>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavLink key={l.name} href={l.href}>
              {l.name}
            </NavLink>
          ))}
          <ThemeToggle />
          <a href="#contact" className="accent-button" data-analytics="cta-nav-contact">
            Book service
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle className="hidden sm:flex" />
          <MobileToggle open={open} setOpen={setOpen} />
        </div>
      </div>

      <MobileMenu
        open={open}
        links={links}
        onNavigate={() => setOpen(false)}
        extra={
          <div className="mt-4 flex flex-col gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="accent-button justify-center"
              data-analytics="cta-nav-contact-mobile"
            >
              Book service
            </a>
          </div>
        }
      />
    </nav>
  );
}