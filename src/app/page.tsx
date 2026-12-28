import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import CompanyPositioning from "@/components/CompanyPositioning";
import Products from "@/components/Products";
import GlassBottles from "@/components/GlassBottles";
import Export from "@/components/Export";
import Sustainability from "@/components/Sustainability";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky Navigation */}
      <Header />

      {/* Main Content Layout */}
      <main className="flex-1 w-full">
        {/* Hero Area */}
        <Hero />

        {/* Value Propositions Features Grid */}
        <Features />

        {/* Story, Vision, Mission, Commitment */}
        <About />

        {/* Company Business Model & Positioning */}
        <CompanyPositioning />

        {/* Sizes, Preforms, and Private Label Catalog */}
        <Products />

        {/* 60 ml & 100 ml Glass Bottles for Juices & Wellness Shots */}
        <GlassBottles />

        {/* Global Export Section */}
        <Export />

        {/* Decomposition Cycle and Carbon footprints */}
        <Sustainability />

        {/* RFQ and Inquiry Contact Form */}
        <Contact />
      </main>

      {/* Footer Details and Downloads */}
      <Footer />
    </>
  );
}
