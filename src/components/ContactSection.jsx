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

  const bayImage = "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80";
  const detailImage = "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80";

  return (
    <section id="contact" className="relative">
      <div className="section-shell py-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-6">
            <p className="section-kicker">Contact</p>
            <h2 className="text-3xl font-semibold text-[#1b1f3b] dark:text-white sm:text-4xl">
              Ready when you are
            </h2>
            <p className="text-base text-[#424769] dark:text-[#d5d8ff]">
              Book online or reach out directly. We will confirm your appointment, send a digital intake form, and tailor the inspection to your vehicle history.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactMethods.map((method) => (
                <a
                  key={method.label}
                  href={method.href}
                  className="card-surface flex flex-col gap-2 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#2d3250]/30"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#f9b17a]">
                    {method.label}
                  </span>
                  <span className="text-lg font-semibold text-[#1b1f3b] dark:text-white">
                    {method.value}
                  </span>
                  <span className="text-sm text-[#424769] dark:text-[#d5d8ff]">{method.description}</span>
                </a>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border border-[#676f9d]/40 shadow-lg shadow-[#2d3250]/20 dark:border-[#424769] dark:shadow-black/40">
              <img
                src={bayImage}
                alt="Customer vehicle staged in the Olympic Automotive service bay"
                className="h-48 w-full object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1b1f3b]/45 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#2d3250] shadow-sm">
                Service bay
              </span>
            </div>
          </div>

          <div className="card-surface flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#676f9d]/40 bg-[#f5f6ff]/70 dark:border-[#424769] dark:bg-[#272b47]">
              <img
                src={detailImage}
                alt="Technician detailing a vehicle after service"
                className="h-52 w-full object-cover opacity-95"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b1f3b]/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 space-y-1 text-white">
                <p className="text-xs uppercase tracking-[0.3em] text-[#f9b17a]">Vehicle return</p>
                <p className="text-lg font-semibold">Detailed, photographed, and ready for pickup</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.3em] text-[#f9b17a]">
                Service hours
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#424769] dark:text-[#d5d8ff]">
                {hours.map((item) => (
                  <li key={item.day} className="flex items-center justify-between">
                    <span>{item.day}</span>
                    <span className="font-medium text-[#1b1f3b] dark:text-white">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#f9b17a]/40 bg-[#f9b17a]/15 p-4 text-sm text-[#2d3250] shadow-inner dark:border-[#f9b17a]/40 dark:bg-[#f9b17a]/20 dark:text-[#1b1f3b]">
              Same-day shuttle and loaner vehicles available on request. Let us know when scheduling so we can reserve a spot.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}