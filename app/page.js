import BackToTop from "@/components/common/BackToTop";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

import Contact from "@/components/sections/Contact";
import Dashboard from "@/components/sections/Dashboard";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Impact from "@/components/sections/Impact";
import Technology from "@/components/sections/Technology";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-white">
      <Navbar />

      <Hero />
      <HowItWorks />
      <Dashboard />
      <Technology />
      <Impact />
      <Contact />

      <Footer />

      <BackToTop />
    </main>
  );
}