'use client'

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { NoiseBackground } from "@/components/ui/noise-background";
import { motion, useScroll, useTransform } from "framer-motion";
import infinityImage1 from "../../public/images/nice2.0.png";
import infinityImage2 from "../../public/images/infiniteB.png";
import infinityImage3 from "../../public/images/infiniteE.png";

const services = [
  {
    id: "web",
    index: "01",
    piece: "spiral" as const,
    title: "Web Design & Development",
    intro:
      "Custom-built platforms, not page builders. We design and engineer the site or system your business actually needs — then own it end to end, from interface to database.",
    features: [
      "Marketing & brand websites",
      "Client portals & dashboards",
      "E-commerce & booking systems",
      "Custom web applications",
      "API integrations & automation",
      "Ongoing hosting & maintenance",
    ],
    stack: "React · Next.js · TypeScript · Node · PostgreSQL · Tailwind · MERN · Much more!",
  },
  {
    id: "ai",
    index: "02",
    piece: "cube" as const,
    title: "AI & Machine Learning",
    intro:
      "Applied machine learning built around a real business problem — forecasting, classification, ranking, or automation — not a chatbot wrapper bolted onto your site.",
    features: [
      "Predictive & forecasting models",
      "Classification & scoring systems",
      "Workflow & document automation",
      "Data pipelines & feature engineering",
      "Model monitoring & retraining",
      "Custom internal AI tooling",
    ],
    stack: "Python · PyTorch · scikit-learn · Pandas",
  },
  {
    id: "gis",
    index: "03",
    piece: "staircase" as const,
    title: "Geospatial Intelligence",
    intro:
      "Spatial analysis for decisions tied to land, property, and infrastructure — suitability modelling, siting studies, and mapping systems built on real geographic data.",
    features: [
      "Land & site suitability analysis",
      "Property & infrastructure mapping",
      "Spatial dashboards & data viz",
      "Resource & terrain analysis",
      "Custom map-based applications",
      "County & regional data studies",
    ],
    stack: "QGIS · Python · PostGIS · ArcGIS · Mapbox",
  },
];

// Cycled across the three per-service sections so each one reads a little
// differently instead of repeating the exact same render.
const serviceVisuals = [infinityImage2, infinityImage3, infinityImage1];

export default function ServicesPage() {
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 1000], [0, -150]);

  return (
    <main className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Navbar />

      {/* ---------------------------------------------------------------- */}
      {/* HERO — one anchor shape + two smaller accents orbiting it,       */}
      {/* contained in its own column so nothing collides with the nav    */}
      {/* or the text block.                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="pointer-events-none absolute inset-0 bg-noise" />
        <div className="container-edge relative z-10 px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-8">
            {/* Text column */}
            <div className="max-w-xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold/60" />
                <span className="eyebrow">Services</span>
              </div>
              <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400/60 md:text-6xl">
                Built as infrastructure, not a one-off deliverable.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-bone/60">
                Every engagement sits under one of three disciplines. Some projects
                need one, some need all three working together — either way, the
                same team builds it, so nothing gets lost in translation.
              </p>
            </div>

            {/* Visual column */}
            <div className="relative h-[320px] sm:h-[400px] lg:h-[560px]">
              {/* Anchor shape, centered in its own box */}
              <motion.img
                src={infinityImage1.src}
                alt="Custos Stator infinity emblem, 3D render"
                className="absolute left-1/2 top-1/2 w-[240px] -translate-x-1/2 -translate-y-1/2 sm:w-[320px] lg:w-[420px]"
                animate={{ y: [-18, 18], rotate: [-3, 3, -3] }}
                transition={{
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 6,
                  ease: "easeInOut",
                }}
              />

              {/* Small accent, upper-right — scroll parallax (y) + ambient drift (x) */}
              <motion.img
                src={infinityImage2.src}
                alt=""
                aria-hidden
                className="absolute right-[4%] top-[4%] hidden w-[110px] sm:block lg:right-[8%] lg:top-[8%] lg:w-[150px]"
                style={{ y: heroParallax }}
                animate={{ x: [-6, 6] }}
                transition={{
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 4,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              />

              {/* Small accent, lower-left, rotated */}
              <motion.img
                src={infinityImage3.src}
                alt=""
                aria-hidden
                className="absolute bottom-[6%] left-[2%] hidden w-[120px] rotate-[24deg] sm:block lg:bottom-[10%] lg:left-[6%] lg:w-[160px]"
                style={{ y: heroParallax }}
                animate={{ x: [6, -6], rotate: [24, 30, 24] }}
                transition={{
                  repeat: Infinity,
                  repeatType: "mirror",
                  duration: 5,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* SERVICE SECTIONS — each gets one floating render in a corner,    */}
      {/* alternating sides so it matches the alternating background      */}
      {/* rhythm already in place (bg-umber/30 on odd sections).          */}
      {/* ---------------------------------------------------------------- */}
      {services.map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className={`relative overflow-hidden border-t border-white/10 py-20 md:py-28 ${
            i % 2 === 1 ? "bg-umber/30" : ""
          }`}
        >
          <motion.img
            src={serviceVisuals[i % serviceVisuals.length].src}
            alt=""
            aria-hidden
            className={`pointer-events-none absolute z-0 hidden w-[200px] opacity-45 lg:block lg:w-[240px] ${
              i % 2 === 1
                ? "-left-14 bottom-8 rotate-[-16deg]"
                : "-right-14 top-12 rotate-[14deg]"
            }`}
            animate={{ y: i % 2 === 1 ? [12, -12] : [-12, 12] }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: 5 + i,
              ease: "easeInOut",
            }}
          />

          <div className="container-edge relative z-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20 px-10">
              <div>
                <span className="fig-label text-gold/60">FIG. {service.index}</span>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-bone md:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-bone/60">
                  {service.intro}
                </p>
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-bone/35">
                  {service.stack}
                </p>
                <div className="py-8">
                  <NoiseBackground
                    containerClassName="w-fit p-2 rounded-full mx-auto"
                    gradientColors={[
                      "rgb(255, 100, 150)",
                      "rgb(100, 150, 255)",
                      "rgb(255, 200, 100)",
                    ]}
                  >
                    <Link
                      href="/contact"
                      className="h-full w-full cursor-pointer rounded-full bg-linear-to-r from-neutral-100 via-neutral-100 to-white px-4 py-2 text-black shadow-[0px_2px_0px_0px_var(--color-neutral-50)_inset,0px_0.5px_1px_0px_var(--color-neutral-400)] transition-all duration-100 active:scale-98 dark:from-black dark:via-black dark:to-neutral-900 dark:text-white dark:shadow-[0px_1px_0px_0px_var(--color-neutral-950)_inset,0px_1px_0px_0px_var(--color-neutral-800)] flex items-center justify-center"
                    >
                      Discuss this Service &rarr;
                    </Link>
                  </NoiseBackground>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 bg-void p-6">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <span className="text-sm leading-snug text-bone/75">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="relative overflow-hidden border-t border-white/10 bg-void py-24 text-center px-14">
  {/* Background image, visible only through animated diagonal slits */}
  <div
    aria-hidden
    className="shutter-mask pointer-events-none absolute inset-0 opacity-25"
    style={{
      backgroundImage: "url('/images/nice.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  />
  <div className="pointer-events-none absolute inset-0 bg-noise" />

  <div className="container-edge relative z-10">
    <h2 className="font-display text-3xl font-semibold leading-tight text-bone md:text-4xl">
      Not sure which fits?
    </h2>
    <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/80">
      Tell us the problem. We&apos;ll tell you the build.
    </p>
    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-bone/55">
      Most projects don&apos;t arrive pre-scoped — they arrive as a business problem. We&apos;ll help you work out
      what it actually needs.
    </p>
    <div className="mt-10 flex justify-center">
      <div className="md:flex">
          <Link
            href="/contact"
            className="
            inline-flex h-12 animate-shimmer items-center justify-center 
            rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] 
            bg-[length:200%_100%] px-6 font-medium text-slate-400 transition-colors
             focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2
              focus:ring-offset-slate-50
            "
          >
            Start the conversation <ArrowUpRight className="h-3.5 w-3.5" /> 
          </Link>
        </div>
    </div>
  </div>

  <style jsx global>{`
    @property --bar-width {
      syntax: '<length>';
      inherits: false;
      initial-value: 34px;
    }

    .shutter-mask {
      --bar-width: 34px;
      -webkit-mask-image: repeating-linear-gradient(
        115deg,
        #000 0px,
        #000 var(--bar-width),
        transparent var(--bar-width),
        transparent 40px
      );
      mask-image: repeating-linear-gradient(
        115deg,
        #000 0px,
        #000 var(--bar-width),
        transparent var(--bar-width),
        transparent 40px
      );
      animation: shutter-breathe 6s ease-in-out infinite;
    }

    @keyframes shutter-breathe {
      0%,
      100% {
        --bar-width: 34px; /* mostly closed — thin slits */
      }
      50% {
        --bar-width: 6px; /* mostly open — wide slits */
      }
    }
  `}</style>
</section>
      <Footer />
    </main>
  );
}