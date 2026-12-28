"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FadeUp, StaggerContainer } from "./AnimationUtils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const formats = [
  {
    id: "60ml-round",
    volume: "60 ml",
    name: "Round Shot Bottle",
    alt: "Illustration of a clear round shot bottle",
    image: "/glass-60ml-round-shot.webp",
    tag: "Most Popular",
    desc: "Compact clear glass profile designed for ginger shots, turmeric blends, and concentrated daily wellness tonics.",
    highlights: ["Single-serve shot format", "Clear flint glass aesthetic", "Screw-thread neck finish"],
  },
  {
    id: "100ml-marasca",
    volume: "100 ml",
    name: "Marasca-Style Bottle",
    alt: "Illustration of a clear marasca-style bottle",
    image: "/glass-100ml-marasca.webp",
    tag: "Retail Ready",
    desc: "Slender square-body silhouette built for single-serve juices, botanical infusions, and high-shelf-impact beverage lines.",
    highlights: ["Space-efficient square body", "Premium flat label panels", "Compatible with standard closures"],
  },
];

const quoteChecklist = [
  "Preferred bottle size (60 ml / 100 ml)",
  "Filling method & line type",
  "Estimated order quantity",
  "Delivery destination",
  "Existing cap or bottle specification (if any)",
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

interface GlassBottlesProps {
  variant?: "section" | "page";
}

export default function GlassBottles({ variant = "section" }: GlassBottlesProps) {
  const isPage = variant === "page";

  return (
    <section
      id="glass-bottles"
      className={`${isPage ? "py-16 lg:py-24" : "py-24 lg:py-32"} bg-mist relative overflow-hidden`}
    >
      {/* Subtle ambient glows */}
      <div className="absolute right-[-8%] top-[10%] w-[480px] h-[480px] bg-spring/[0.06] rounded-full blur-[120px] pointer-events-none float-slow-1" />
      <div className="absolute left-[-8%] bottom-[5%] w-[420px] h-[420px] bg-dew/[0.25] rounded-full blur-[110px] pointer-events-none float-slow-2" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <FadeUp className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-spring font-semibold text-[11px] uppercase tracking-[0.16em] mb-4 bg-petal/80 border border-spring/20 px-3.5 py-1.5 rounded-full shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Glass Packaging
            </span>
            {isPage ? (
              <h2 className="font-display font-bold text-3xl md:text-4xl text-deep tracking-tight mb-4">
                Glass bottle{" "}
                <span className="font-serif italic font-semibold text-spring">formats</span>
              </h2>
            ) : (
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-[42px] text-deep tracking-tight leading-[1.15] mb-4">
                Glass Bottles for{" "}
                <span className="font-serif italic font-semibold text-spring">
                  Juices &amp; Wellness Shots
                </span>
              </h2>
            )}
            <p className="text-lichen text-[15.5px] leading-relaxed">
              {isPage
                ? "Illustrative renders. Bottle dimensions and neck finish are confirmed with your quotation."
                : "AQYNTRA supplies empty 60 ml and 100 ml glass bottles for beverage brands and contract bottlers. Explore small-format packaging for ginger shots, turmeric blends and single-serve juices."}
            </p>
          </div>

          {!isPage && (
            <Link
              href="/glass-bottles"
              className="inline-flex items-center gap-2 text-deep hover:text-spring font-semibold text-[13.5px] transition-colors group shrink-0 w-fit"
            >
              View Dedicated Glass Page
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </FadeUp>

        {/* Format Cards */}
        <StaggerContainer
          delayChildren={0.05}
          staggerChildren={0.12}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6"
        >
          {formats.map((item) => (
            <motion.figure
              key={item.id}
              variants={cardVariants}
              className="group bg-petal rounded-3xl border border-deep/[0.06] overflow-hidden shadow-[0_8px_30px_rgba(10,31,20,0.03)] hover:shadow-[0_20px_50px_rgba(10,31,20,0.08)] hover:border-spring/30 transition-all duration-400 flex flex-col"
            >
              {/* Studio Render */}
              <div className="relative aspect-square sm:aspect-[4/3] bg-[#ece7dd] overflow-hidden">
                <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 bg-white/90 backdrop-blur-md border border-deep/[0.06] px-3.5 py-1.5 rounded-full shadow-sm">
                  <span className="font-display font-bold text-[12px] text-deep">
                    {item.volume}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-spring" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-lichen">
                    {item.tag}
                  </span>
                </div>

                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Caption & Details */}
              <figcaption className="p-7 lg:p-8 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-4 mb-2.5">
                  <h3 className="font-display font-bold text-xl lg:text-2xl text-deep tracking-tight">
                    <span className="text-spring">{item.volume}</span> · {item.name}
                  </h3>
                </div>
                <p className="text-lichen text-[14.5px] leading-relaxed mb-6">
                  {item.desc}
                </p>

                <ul className="flex flex-col gap-2.5 mb-7 mt-auto">
                  {item.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 text-[13.5px] text-deep/80"
                    >
                      <CheckCircle2 className="w-4 h-4 text-spring shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:info@aqyntra.com?subject=${encodeURIComponent(
                    `Glass bottle enquiry — ${item.volume} ${item.name}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 bg-mist hover:bg-deep text-deep hover:text-petal font-semibold text-[13.5px] px-5 py-3 rounded-full border border-deep/[0.08] hover:border-deep transition-all duration-300 group/btn w-fit"
                >
                  Request {item.volume} Quote
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                </a>
              </figcaption>
            </motion.figure>
          ))}
        </StaggerContainer>

        {/* Render disclaimer */}
        {!isPage && (
          <p className="text-[12.5px] text-lichen/80 italic mb-12 text-center md:text-left">
            Illustrative renders. Bottle dimensions and neck finish are confirmed with your quotation.
          </p>
        )}

        {/* Filling Line Advisory Block */}
        <FadeUp delay={0.1} className={isPage ? "mt-10" : ""}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A1F14] via-[#103322] to-[#14432A] text-petal p-8 md:p-12 lg:p-14 border border-white/10 shadow-[0_24px_60px_rgba(10,31,20,0.16)]">
            <div className="absolute inset-0 bg-grid-pattern-dark opacity-40 pointer-events-none" />
            <div className="absolute -right-24 -top-24 w-[380px] h-[380px] bg-spring/[0.12] rounded-full blur-[110px] pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="text-spring font-semibold text-[11px] uppercase tracking-[0.18em] mb-4 block">
                  Custom Quotation &amp; Line Matching
                </span>
                <h3 className="font-display font-bold text-2xl md:text-3xl lg:text-4xl tracking-tight leading-[1.15] mb-5">
                  Find a bottle for your{" "}
                  <span className="font-serif italic font-normal text-dew text-glow-green">
                    filling line
                  </span>
                </h3>
                <p className="text-petal/75 text-[15px] leading-relaxed mb-4 max-w-[60ch]">
                  Whether you’re launching a new drink or sourcing bottles for an existing line, we
                  can help you compare bottle profiles, neck finishes and closure options for your
                  chosen fill volume.
                </p>
                <p className="text-petal/65 text-[14.5px] leading-relaxed mb-8 max-w-[60ch]">
                  For a quotation, share your preferred bottle size, filling method, order quantity
                  and delivery destination. If you already use a specific cap or bottle, include its
                  specification so we can review the closest available option.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={isPage ? "/#contact" : "#contact"}
                    className="inline-flex items-center gap-2 bg-spring hover:bg-accent-light text-deep font-semibold text-[14px] px-6 py-3.5 rounded-full shadow-lg shadow-spring/20 transition-all hover:-translate-y-0.5 group"
                  >
                    Enquire About Glass Bottles
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="mailto:info@aqyntra.com?subject=Glass%20bottle%20enquiry"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 text-petal border border-white/15 font-medium text-[14px] px-6 py-3.5 rounded-full backdrop-blur-sm transition-all"
                  >
                    <Mail className="w-4 h-4 text-dew" />
                    info@aqyntra.com
                  </a>
                </div>
              </div>

              {/* Quote Checklist */}
              <div className="lg:col-span-5">
                <div className="bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-2xl p-6 lg:p-7">
                  <h4 className="font-display font-semibold text-[13px] text-dew uppercase tracking-[0.14em] mb-4">
                    Include in your enquiry
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {quoteChecklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[13.5px] text-petal/85 leading-snug"
                      >
                        <span className="w-5 h-5 rounded-full bg-spring/20 text-spring flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-petal/45">
                    <span>AQYNTRA · Vishal Singh Global</span>
                    <span>New Delhi, India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
