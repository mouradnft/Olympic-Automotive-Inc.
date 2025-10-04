import ServiceCard from "../components/ui/ServiceCard.jsx";
import { resolveImage } from "@/assets/images/resolveImage.js";

const imageDiagnostics = resolveImage("service-diagnostics");
const imageMaintenance = resolveImage("service-maintenance");
const imageBrakes = resolveImage("service-brakes");
const imageElectrical = resolveImage("service-electrical");

export default function ServicesSection() {
  const services = [
    {
      title: "Diagnostics & Engine Repair",
      description:
        "Dealer-grade scan tools and experienced technicians isolate the true issue before we turn a wrench.",
      highlights: [
        "Factory scan reports",
        "Smog-ready tuning",
        "Hybrid systems",
      ],
      imageSrc: imageDiagnostics,
      imageAlt: "Technician performing diagnostics on a sedan",
      imageWidth: 900,
      imageHeight: 600,
    },
    {
      title: "Oil Change & Preventative Care",
      description:
        "Proactive maintenance plans extend engine life with premium fluids, filters, and health checks each visit.",
      highlights: ["Synthetic blends", "Fluid sampling", "Digital inspection"],
      imageSrc: imageMaintenance,
      imageAlt: "Technician adding premium oil to an engine",
      imageWidth: 900,
      imageHeight: 600,
    },
    {
      title: "Brakes, Tires & Alignment",
      description:
        "Road-ready braking and handling packages tailored to daily commuters, fleets, and weekend explorers.",
      highlights: [
        "Road-force balance",
        "ADAS calibrations",
        "Performance kits",
      ],
      imageSrc: imageBrakes,
      imageAlt: "Mechanic inspecting a vehicle's braking system",
      imageWidth: 900,
      imageHeight: 600,
    },
    {
      title: "Electrical & Power Systems",
      description:
        "Precision testing keeps starters, batteries, alternators, and modern electronics operating in sync.",
      highlights: [
        "Battery load tests",
        "Charging upgrades",
        "Firmware updates",
      ],
      imageSrc: imageElectrical,
      imageAlt: "Technician testing vehicle electrical components",
      imageWidth: 900,
      imageHeight: 600,
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-lavender/30 to-transparent" />
      <div className="section-shell py-12">
        <div className="max-w-2xl space-y-4">
          <p className="section-kicker">Service catalog</p>
          <h2
            id="services-title"
            className="text-3xl font-semibold text-navy sm:text-4xl"
          >
            Services engineered for long-term performance
          </h2>
          <p className="text-base text-navy/80">
            Every repair comes with a photographic inspection report, priority
            updates, and honest recommendations aligned with your driving style.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}


