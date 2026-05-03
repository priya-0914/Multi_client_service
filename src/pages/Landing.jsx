import React from "react";
import LandingNavbar from "../components/landing/LandingNavbar";
import Hero from "../components/landing/Hero";
import Services from "../components/landing/Services";
import HowItWorks from "../components/landing/HowItWorks";
import Providers from "../components/landing/Providers";
import PopularServices from "../components/landing/PopularServices";
import Testimonials from "../components/landing/Testimonials";
import CTASection from "../components/landing/CTASection";
import ContactSection from "../components/landing/ContactSection";
import Footer from "../components/landing/Footer";

function Landing() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <LandingNavbar />
      <Hero />
      <Services />
      <HowItWorks />
      <Providers />
      <PopularServices />
      <Testimonials />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default Landing;
