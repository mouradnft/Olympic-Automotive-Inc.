import { useEffect, useState } from "react";
import Brand from "./Brand";
import NavLink from "./NavLink";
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
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionElements = links
      .map((link) =>
        link.href.startsWith("#") ? document.querySelector(link.href) : null,
      )
      .filter(Boolean);

    if (!sectionElements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  const navClass = [
    "sticky top-0 z-50 border-b transition-all duration-300 backdrop-blur",
    scrolled
      ? "bg-white/90 shadow-lg border-slate-200/70"
      : "bg-white/60 border-transparent",
  ].join(" ");

  return (
    <nav className={navClass}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 text-slate-900 sm:px-6 lg:px-8">
        <Brand>{brand}</Brand>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => {
            const cleanId = l.href.replace(/^#/, "");
            return (
              <NavLink
                key={l.name}
                href={l.href}
                isActive={activeId === cleanId}
              >
                {l.name}
              </NavLink>
            );
          })}
          <a
            href="https://cal.com/mourad-haddad-169arw"
            target="_blank"
            rel="noopener noreferrer"
            className="accent-button"
            data-analytics="cta-nav-book-online"
          >
            Book online
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="https://cal.com/mourad-haddad-169arw"
            target="_blank"
            rel="noopener noreferrer"
            className="accent-outline shrink-0 text-sm"
            data-analytics="cta-nav-book-online-mobile"
          >
            Book online
          </a>
          <MobileToggle open={open} setOpen={setOpen} />
        </div>
      </div>

      <MobileMenu
        open={open}
        links={links}
        onNavigate={() => setOpen(false)}
      />
    </nav>
  );
}





