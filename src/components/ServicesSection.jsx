export default function ServicesSection() {
  const services = [
    {
      title: "Diagnostics & Engine Repair",
      description:
        "Dealer-grade scan tools and experienced technicians isolate the true issue before we turn a wrench.",
      highlights: ["Factory scan reports", "Smog-ready tuning", "Hybrid systems"],
      image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Oil Change & Preventative Care",
      description:
        "Proactive maintenance plans extend engine life with premium fluids, filters, and health checks each visit.",
      highlights: ["Synthetic blends", "Fluid sampling", "Digital inspection"],
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Brakes, Tires & Alignment",
      description:
        "Road-ready braking and handling packages tailored to daily commuters, fleets, and weekend explorers.",
      highlights: ["Road-force balance", "ADAS calibrations", "Performance kits"],
      image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Electrical & Power Systems",
      description:
        "Precision testing keeps starters, batteries, alternators, and modern electronics operating in sync.",
      highlights: ["Battery load tests", "Charging upgrades", "Firmware updates"],
      image: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <section id="services" className="relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#d6d8ff]/30 to-transparent dark:via-[#2d3250]/40" />
      <div className="section-shell py-12">
        <div className="max-w-2xl space-y-4">
          <p className="section-kicker">Service catalog</p>
          <h2 className="text-3xl font-semibold text-[#1b1f3b] dark:text-white sm:text-4xl">
            Services engineered for long-term performance
          </h2>
          <p className="text-base text-[#424769] dark:text-[#d5d8ff]">
            Every repair comes with a photographic inspection report, priority updates, and honest recommendations aligned with your driving style.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.title} className="card-surface flex flex-col gap-4 overflow-hidden">
              <div className="relative -mx-6 -mt-6 h-40 overflow-hidden rounded-[1.7rem] bg-[#1b1f3b]/80">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover opacity-90"
                  loading="lazy"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#1b1f3b]/70 via-transparent" />
                <span className="absolute bottom-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/90 text-sm font-semibold text-[#2d3250] shadow-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-[#1b1f3b] dark:text-white">
                {service.title}
              </h3>
              <p className="text-sm leading-6 text-[#424769] dark:text-[#d5d8ff]">
                {service.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 text-xs text-[#f9b17a]">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[#f9b17a]/40 bg-[#f9b17a]/10 px-3 py-1 dark:border-[#f9b17a]/50 dark:bg-[#f9b17a]/15"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}