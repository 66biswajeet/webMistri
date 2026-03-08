import React from "react";
import HeroSection from "../../components/client/home/Hero";
import Navbar from "../../components/client/Navbar";
import FeatureSection from "../../components/client/home/featureSection/FeatureSection";
import PortfolioSection from "../../components/client/home/portfolioSection/PortfolioSection";
import FaqSection from "../../components/client/home/faq/FaqSection";
import Footer from "../../components/client/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <HeroSection />

      <FeatureSection />

      <PortfolioSection />

      <FaqSection />

      <Footer />
    </>
  );
}
