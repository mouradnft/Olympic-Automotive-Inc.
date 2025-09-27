import Navbar from "./components/navbar";
import HomeSection from "./components/HomeSection";
import ServicesSection from "./components/ServicesSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(249,177,122,0.25),_transparent_65%)] dark:bg-[radial-gradient(circle_at_top,_rgba(249,177,122,0.18),_transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-fixed opacity-[0.08] dark:opacity-[0.12]" />
      <Navbar />
      <main className="relative z-10 space-y-24 pb-32 pt-24">
        <HomeSection />
        <ServicesSection />
        <AboutSection />
        <ContactSection />
      </main>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#e4e8ff] via-transparent to-transparent dark:from-[#11142a]" />
    </div>
  );
}