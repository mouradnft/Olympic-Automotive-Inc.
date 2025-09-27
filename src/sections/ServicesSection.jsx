import serviceDiagnostics from "../assets/images/service-diagnostics.jpg";
import serviceMaintenance from "../assets/images/service-maintenance.jpg";
import serviceBrakes from "../assets/images/service-brakes.jpg";
import serviceElectrical from "../assets/images/service-electrical.jpg";

export default function ServicesSection() {
  const services = [
    {
      title: "Diagnostics & Engine Repair",
      description:
        "Dealer-grade scan tools and experienced technicians isolate the true issue before we turn a wrench.",
      highlights: ["Factory scan reports", "Smog-ready tuning", "Hybrid systems"],
      image: serviceDiagnostics,
      width: 900,
      height: 600,
    },
    {
      title: "Oil Change & Preventative Care",
      description:
        "Proactive maintenance plans extend engine life with premium fluids, filters, and health checks each visit.",
      highlights: ["Synthetic blends", "Fluid sampling", "Digital inspection"],
      image: serviceMaintenance,
      width: 900,
      height: 600,
    },
    {
      title: "Brakes, Tires & Alignment",
      description:
        "Road-ready braking and handling packages tailored to daily commuters, fleets, and weekend explorers.",
      highlights: ["Road-force balance", "ADAS calibrations", "Performance kits"],
      image: serviceBrakes,
      width: 900,
      height: 600,
    },
    {
      title: "Electrical & Power Systems",
      description:
        "Precision testing keeps starters, batteries, alternators, and modern electronics operating in sync.",
      highlights: ["Battery load tests", "Charging upgrades", "Firmware updates"],
      image: serviceElectrical,
      width: 900,
      height: 600,
    },
  ];

  return (
    <section id="services" aria-labelledby="services-title" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-lavender/30 to-transparent dark:via-surface/40" />
      <div className="section-shell py-12">
        <div className="max-w-2xl space-y-4">
          <p className="section-kicker">Service catalog</p>
          <h2 id="services-title" className="text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
            Services engineered for long-term performance
          </h2>
          <p className="text-base text-navy/80 dark:text-lavender/80">
            Every repair comes with a photographic inspection report, priority updates, and honest recommendations aligned with your driving style.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.title} className="card-surface flex flex-col gap-4 overflow-hidden">
              <div className="relative -mx-6 -mt-6 h-40 overflow-hidden rounded-[1.7rem] bg-navy/80">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover opacity-90"
                  loading="lazy"
                  width={service.width}
                  height={service.height}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent" />
                <span className="absolute bottom-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/90 text-sm font-semibold text-surface/80 shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-navy dark:text-white">
                {service.title}
              </h3>
              <p className="text-sm leading-6 text-navy/80 dark:text-lavender/80">
                {service.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 text-xs text-peach">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-peach/40 bg-peach/10 px-3 py-1 dark:border-peach/50 dark:bg-peach/15"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <a href="#contact" className="accent-button" data-analytics="cta-services-contact">
            Book inspection
          </a>
        </div>
      </div>
    </section>
  );
}