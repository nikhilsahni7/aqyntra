import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import Header from "@/components/Header";
import GlassBottles from "@/components/GlassBottles";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Glass Bottles for Juices & Wellness Shots | AQYNTRA",
  description:
    "Explore 60 ml and 100 ml glass bottles from AQYNTRA for juice and wellness shots. Request specifications and bulk pricing.",
};

export default function GlassBottlesPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-mist">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#0A1F14] via-[#103F38] to-[#185548] text-white pt-36 pb-20 lg:pt-44 lg:pb-28">
          <div className="absolute inset-0 bg-grid-pattern-dark opacity-35 pointer-events-none" />
          <div className="absolute right-[-10%] top-[-20%] w-[520px] h-[520px] bg-spring/[0.12] blur-[140px] rounded-full pointer-events-none" />
          <div className="absolute left-[-10%] bottom-[-25%] w-[420px] h-[420px] bg-dew/[0.08] blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <span className="inline-flex items-center gap-2 text-dew font-semibold text-[11px] uppercase tracking-[0.2em] mb-5 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full backdrop-blur-sm">
              Glass Packaging · 60 ml &amp; 100 ml
            </span>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06] max-w-[16ch] mb-6">
              Glass Bottles for{" "}
              <span className="font-serif italic font-normal text-dew text-glow-green">
                Juices &amp; Wellness Shots
              </span>
            </h1>

            <p className="text-white/80 text-[16.5px] lg:text-[18px] leading-relaxed max-w-[58ch] mb-9">
              AQYNTRA supplies empty 60 ml and 100 ml glass bottles for beverage brands and
              contract bottlers. Explore small-format packaging for ginger shots, turmeric blends
              and single-serve juices.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:info@aqyntra.com?subject=Glass%20bottle%20enquiry"
                className="inline-flex items-center gap-2 bg-[#f1efd6] hover:bg-white text-[#143d35] font-semibold text-[14.5px] px-7 py-3.5 rounded-full shadow-xl transition-all hover:-translate-y-0.5 group"
              >
                <Mail className="w-4 h-4" />
                Enquire about glass bottles
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 text-white/85 hover:text-white border border-white/20 hover:border-white/40 font-medium text-[14.5px] px-7 py-3.5 rounded-full backdrop-blur-sm transition-all"
              >
                Request Quotation Form
              </a>
            </div>
          </div>
        </section>

        {/* Bottle Formats & Filling Line Advisory */}
        <GlassBottles variant="page" />
      </main>

      <Footer />
    </>
  );
}
