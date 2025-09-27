import contactBay from "../assets/images/contact-bay.jpg";
import contactDetail from "../assets/images/contact-detail.jpg";

export default function ContactSection() {
  const contactMethods = [
    {
      label: "Call",
      value: "(000) 000-0000",
      href: "tel:+10000000000",
      description: "Speak directly with a service advisor in minutes.",
    },
    {
      label: "Email",
      value: "service@olympicauto.example",
      href: "mailto:service@olympicauto.example",
      description: "Send repair history or request a custom quote.",
    },
  ];

  const hours = [
    { day: "Mon - Fri", time: "7:30 am - 6:00 pm" },
    { day: "Saturday", time: "9:00 am - 2:00 pm" },
    { day: "Sunday", time: "Closed" },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative">
      <div className="section-shell py-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-6">
            <p className="section-kicker">Contact</p>
            <h2 id="contact-title" className="text-3xl font-semibold text-navy dark:text-white sm:text-4xl">
              Ready when you are
            </h2>
            <p className="text-base text-navy/80 dark:text-lavender/80">
              Book online or reach out directly. We will confirm your appointment, send a digital intake form, and tailor the inspection to your vehicle history.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactMethods.map((method) => (
                <a
                  key={method.label}
                  href={method.href}
                  className="card-surface flex flex-col gap-2 transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-peach">
                    {method.label}
                  </span>
                  <span className="text-lg font-semibold text-navy dark:text-white">
                    {method.value}
                  </span>
                  <span className="text-sm text-navy/80 dark:text-lavender/80">{method.description}</span>
                </a>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-lavender/40 shadow-lg dark:border-lavender/60 dark:shadow-black/40">
              <img
                src={contactBay}
                alt="Customer vehicle staged in the Olympic Automotive service bay"
                className="h-48 w-full object-cover"
                loading="lazy"
                width="1200"
                height="800"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-surface shadow-sm">
                Service bay
              </span>
            </div>
          </div>

          <div className="card-surface flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-3xl border border-lavender/40 bg-lavender/20 dark:border-lavender/60 dark:bg-surface">
              <img
                src={contactDetail}
                alt="Technician detailing a vehicle after service"
                className="h-52 w-full object-cover opacity-95"
                loading="lazy"
                width="800"
                height="533"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 space-y-1 text-white">
                <p className="text-xs uppercase tracking-[0.3em] text-peach">Vehicle return</p>
                <p className="text-lg font-semibold">Detailed, photographed, and ready for pickup</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-peach">
                Service hours
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-navy/80 dark:text-lavender/80">
                {hours.map((item) => (
                  <li key={item.day} className="flex items-center justify-between">
                    <span>{item.day}</span>
                    <span className="font-medium text-navy dark:text-white">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-peach/40 bg-peach/15 p-4 text-sm text-surface shadow-inner dark:border-peach/40 dark:bg-peach/20 dark:text-navy">
              Same-day shuttle and loaner vehicles available on request. Let us know when scheduling so we can reserve a spot.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}