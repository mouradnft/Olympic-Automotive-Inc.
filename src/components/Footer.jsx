export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200/70 bg-white/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 text-slate-700">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm">&copy; {new Date().getFullYear()} Olympic Automotive Inc.</p>
          <nav className="flex gap-4 text-sm">
            <a href="#home"><span className="hover-underline">Home</span></a>
            <a href="#services"><span className="hover-underline">Services</span></a>
            <a href="#about"><span className="hover-underline">About</span></a>
            <a href="#contact"><span className="hover-underline">Contact</span></a>
            <a
              href="https://www.google.com/maps/place/Olympic+Automotive+Inc./@47.8758938,-122.2793954,16z/data=!4m6!3m5!1s0x5490041436f7edc9:0x1cbe2130e53f0c6!8m2!3d47.8758902!4d-122.2768205!16s%2Fg%2F1tp0dc98?entry=ttu&g_ep=EgoyMDI1MDkzMC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              data-analytics="cta-footer-map"
              aria-label="Open Google Maps location (opens in a new tab)"
              title="Open Google Maps location"
            >
              <span className="hover-underline">Location</span>
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}








