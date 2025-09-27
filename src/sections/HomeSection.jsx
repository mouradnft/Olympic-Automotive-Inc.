import StatCard from "../components/ui/StatCard.jsx";
import heroImage from "../assets/images/hero.jpg";
import inspectionImage from "../assets/images/inspection.jpg";

export default function HomeSection() {
  const stats = [
    { label: "Vehicles serviced", value: "14k+" },
    { label: "Average response", value: "< 2 hrs" },
    { label: "Warranty coverage", value: "24 months" },
    { label: "Customer rating", value: "4.9 / 5" },
  ];

  return (
    <section id="home" aria-labelledby="home-title" className="relative">
      <div className="absolute inset-x-0 -top-32 -z-10 h-72 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.32),transparent_65%)] dark:bg-[radial-gradient(circle_at_top,rgba(17,24,39,0.45),transparent_60%)]" />
      <div className="section-shell py-12 lg:flex-row lg:items-center lg:py-16">
        <div className="max-w-2xl space-y-6">
          <p className="section-kicker">Precision service, trusted care</p>
          <h1
            id="home-title"
            className="text-4xl font-bold tracking-tight text-navy dark:text-white sm:text-5xl"
          >
            Keep your vehicle performing like new.
          </h1>
          <p className="text-lg text-navy/80 dark:text-lavender/80">
            Olympic Automotive delivers dealership-grade diagnostics, repairs,
            and preventative maintenance with transparent pricing and same-day
            updates at every step.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#contact"
              className="accent-button"
              data-analytics="cta-hero-contact"
            >
              Book an appointment
            </a>
            <a
              href="#services"
              className="accent-outline"
              data-analytics="cta-hero-services"
            >
              Explore services
            </a>
          </div>
        </div>

        <div className="relative mt-10 flex-1 lg:mt-0">
          <div className="relative ml-auto w-full max-w-xl">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-lavender/40 shadow-2xl dark:border-lavender/60 dark:shadow-black/40">
              <img
                src={heroImage}
                alt="Technician inspecting a vehicle engine"
                className="h-[22rem] w-full object-cover"
                loading="lazy"
                width="1280"
                height="853"
              />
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
              <div className="space-y-2 text-sm text-navy/80 dark:text-lavender/80">
                <p className="font-semibold text-navy dark:text-white">
                  Digital inspection walk-through
                </p>
                <p>
                  We send a narrated video with every visit so you can approve
                  work confidently.
                </p>
              </div>
            </div>
          </div>

          <div className="card-surface mt-16 grid gap-6 text-sm text-navy/80 dark:text-lavender/80 sm:text-base lg:absolute lg:-bottom-12 lg:right-0 lg:w-[26rem]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-peach">
              Why drivers choose us
            </p>
            <dl className="grid grid-cols-2 gap-6">
              {stats.map((item) => (
                <StatCard
                  key={item.label}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
