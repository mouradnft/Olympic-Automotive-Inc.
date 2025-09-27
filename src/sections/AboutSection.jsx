import aboutShop from "../assets/images/about-shop.jpg";
import aboutTeam from "../assets/images/about-team.jpg";

export default function AboutSection() {
  const milestones = [
    {
      year: "2007",
      title: "Opened our first service bay",
      detail:
        "Started as a two-bay family shop focused on honest diagnostics and follow-through.",
    },
    {
      year: "2014",
      title: "Invested in hybrid certification",
      detail:
        "Expanded tooling and training to support late-model hybrids and EV drivetrains.",
    },
    {
      year: "2021",
      title: "Launched digital service updates",
      detail:
        "Introduced text and email updates with video walkthroughs of every inspection.",
    },
  ];

  const values = [
    {
      title: "Transparent by default",
      detail:
        "No surprise line items. Every quote is broken down with parts, labor, and priority level.",
    },
    {
      title: "Certified technicians",
      detail:
        "ASE Master Certified team with continuing education on the newest OEM bulletins.",
    },
    {
      title: "Comfortable waiting lounge",
      detail:
        "Fresh coffee, fast Wi-Fi, and quiet workspaces if you choose to stay during quick services.",
    },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative">
      <div className="section-shell py-12">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-6">
            <p className="section-kicker">About the shop</p>
            <h2
              id="about-title"
              className="text-3xl font-semibold text-navy dark:text-white sm:text-4xl"
            >
              A technician-led shop built around trust
            </h2>
            <p className="text-base text-navy/80 dark:text-lavender/80">
              We believe drivers deserve clarity. From the first inspection
              photo to the post-service check-in, our goal is to give you
              confidence in every mile ahead.
            </p>

            <ol className="relative space-y-6 border-l border-lavender/40 pl-6 dark:border-lavender/60">
              {milestones.map((item) => (
                <li key={item.year} className="relative space-y-1">
                  <div className="absolute -left-[13px] h-3 w-3 rounded-full border border-white bg-peach shadow dark:border-surface" />
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-peach">
                    {item.year}
                  </p>
                  <h3 className="text-lg font-semibold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-navy/80 dark:text-lavender/80">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-[2.25rem] border border-lavender/40 shadow-2xl dark:border-lavender/60 dark:shadow-black/40">
              <img
                src={aboutShop}
                alt="Olympic Automotive technicians servicing vehicles"
                className="h-64 w-full object-cover"
                loading="lazy"
                width="1200"
                height="800"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
            </div>
            <div className="card-surface flex items-center gap-4">
              <img
                src={aboutTeam}
                alt="Lead technicians collaborating in the service bay"
                className="h-20 w-20 rounded-2xl object-cover shadow-md"
                loading="lazy"
                width="800"
                height="533"
              />
              <div className="space-y-2 text-sm text-navy/80 dark:text-lavender/80">
                <p className="font-semibold text-navy dark:text-white">
                  Meet the team
                </p>
                <p>
                  Our advisors and technicians collaborate on every job card so
                  nothing gets missed.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {values.map((item) => (
                <article key={item.title} className="card-surface space-y-2">
                  <h3 className="text-lg font-semibold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-navy/80 dark:text-lavender/80">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <a
            href="#contact"
            className="accent-button"
            data-analytics="cta-about-contact"
          >
            Schedule a consultation
          </a>
        </div>
      </div>
    </section>
  );
}
