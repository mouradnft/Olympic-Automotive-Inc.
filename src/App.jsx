import backgroundImage from "./assets/images/background.jpg";
import Navbar from "./components/navbar";
import HomeSection from "./components/HomeSection";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 rounded bg-white px-3 py-1 text-sm font-semibold text-black shadow"
      >
        Skip to content
      </a>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(255,186,140,0.25),transparent_65%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,186,140,0.18),transparent_60%)]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-fixed opacity-[0.08] dark:opacity-[0.12]"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <Navbar />
      <main id="main" className="relative z-10 space-y-24 pb-32 pt-24">
        <HomeSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-lavender/20 via-transparent to-transparent dark:from-surface" />
    </div>
  );
}