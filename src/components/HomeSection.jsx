export default function HomeSection() {
  const stats = [
    { label: "Vehicles serviced", value: "14k+" },
    { label: "Average response", value: "< 2 hrs" },
    { label: "Warranty coverage", value: "24 months" },
    { label: "Customer rating", value: "4.9 / 5" },
  ];

  const heroImage = "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1280&q=80";
  const inspectionImage = "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80";

  return (
    <section id="home" className="relative">
      <div className="absolute inset-x-0 -top-32 -z-10 h-72 bg-[radial-gradient(circle_at_top,_rgba(66,71,105,0.32),_transparent_65%)] dark:bg-[radial-gradient(circle_at_top,_rgba(45,50,80,0.45),_transparent_60%)]" />
      <div className="section-shell py-12 lg:flex-row lg:items-center lg:py-16">
        <div className="max-w-2xl space-y-6">
          <p className="section-kicker">Precision service, trusted care</p>
          <h1 className="text-4xl font-bold tracking-tight text-[#1b1f3b] dark:text-white sm:text-5xl">
            Keep your vehicle performing like new.
          </h1>
          <p className="text-lg text-[#424769] dark:text-[#d5d8ff]">
            Olympic Automotive delivers dealership-grade diagnostics, repairs, and preventative maintenance with transparent pricing and same-day updates at every step.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="accent-button">
              Book an appointment
            </a>
            <a href="#services" className="accent-outline">
              Explore services
            </a>
          </div>
        </div>

        <div className="relative mt-10 flex-1 lg:mt-0">
          <div className="relative ml-auto w-full max-w-xl">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-[#676f9d]/40 shadow-2xl shadow-[#2d3250]/25 dark:border-[#424769] dark:shadow-black/40">
              <img
                src={heroImage}
                alt="Technician inspecting a vehicle engine"
                className="h-[22rem] w-full object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b1f3b]/60 via-transparent to-transparent" />
            </div>
            <div className="card-surface absolute -bottom-10 -left-10 hidden max-w-xs gap-4 rounded-3xl sm:flex">
              <img
                src={inspectionImage}
                alt="Service advisor demonstrating diagnostic results"
                className="h-20 w-20 rounded-2xl object-cover shadow-md shadow-[#2d3250]/20"
                loading="lazy"
              />
              <div className="space-y-2 text-sm text-[#424769] dark:text-[#d5d8ff]">
                <p className="font-semibold text-[#1b1f3b] dark:text-white">Digital inspection walk-through</p>
                <p>We send a narrated video with every visit so you can approve work confidently.</p>
              </div>
            </div>
          </div>

          <div className="card-surface mt-16 grid gap-6 text-sm text-[#424769] dark:text-[#d5d8ff] sm:text-base lg:absolute lg:-bottom-12 lg:right-0 lg:w-[26rem]">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f9b17a]">
              Why drivers choose us
            </p>
            <dl className="grid grid-cols-2 gap-6">
              {stats.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-xs font-medium uppercase tracking-widest text-[#f9b17a]">
                    {item.label}
                  </dt>
                  <dd className="text-2xl font-semibold text-[#1b1f3b] dark:text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}