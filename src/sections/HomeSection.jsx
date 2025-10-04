import ShowcaseSection from "@/sections/ShowcaseSection.jsx";
import heroImage from "../assets/images/hero.jpg";
import inspectionImage from "../assets/images/inspection.jpeg";

export default function HomeSection() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative">
      <div className="absolute inset-x-0 -top-32 -z-10 h-72 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.32),transparent_65%)]" />
      <div className="section-shell py-12 lg:flex-row lg:items-center lg:py-16">
        <div className="max-w-2xl space-y-6">
          <p className="section-kicker">Precision service, trusted care</p>
          <h1
            id="home-title"
            className="text-4xl font-bold tracking-tight text-navy sm:text-5xl"
          >
            Keep your vehicle performing like new.
          </h1>
          <p className="text-lg text-navy/80">
            Olympic Automotive delivers dealership-grade diagnostics, repairs,
            and preventative maintenance with transparent pricing and same-day
            updates at every step.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="accent-button"
              data-analytics="cta-hero-quote"
            >
              Get a quote
            </a>
            <a
              href="#services"
              className="accent-outline"
              data-analytics="cta-hero-services"
            >
              Explore services
            </a>
            <a
              href="https://www.google.com/maps/place/Olympic+Automotive+Inc./@47.8758938,-122.2793954,16z/data=!4m6!3m5!1s0x5490041436f7edc9:0x1cbe2130e53f0c6!8m2!3d47.8758902!4d-122.2768205!16s%2Fg%2F1tp0dc98?entry=ttu&g_ep=EgoyMDI1MDkzMC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="accent-outline"
              data-analytics="cta-hero-map"
              aria-label="Check our location on Google Maps (opens in a new tab)"
              title="Open Google Maps location"
            >
              Check our location on the map
            </a>
          </div>
        </div>

        <div className="relative mt-10 flex-1 lg:mt-0">
          <div className="relative ml-auto w-full max-w-xl">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-lavender/40 shadow-2xl">
              {/* eslint-disable react/no-unknown-property */}
              <img
                src={heroImage}
                alt="Technician inspecting a vehicle engine"
                className="h-[22rem] w-full object-cover"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                width="1280"
                height="853"
              />
              {/* eslint-enable react/no-unknown-property */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            </div>
            <div className="card-surface absolute -bottom-10 -left-10 hidden max-w-xs gap-4 rounded-3xl sm:flex">
              <img
                src={inspectionImage}
                alt="Service advisor demonstrating diagnostic results"
                className="h-20 w-20 rounded-2xl object-cover shadow-md"
                loading="lazy"
                width="800"
                height="533"
              />
              <div className="space-y-2 text-sm text-navy/80">
                <p className="font-semibold text-navy">
                  Digital inspection walk-through
                </p>
                <p>
                  We send a narrated video with every visit so you can approve
                  work confidently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ShowcaseSection className="mt-8" />
    </section>
  );
}
















