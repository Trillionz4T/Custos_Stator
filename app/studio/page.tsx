"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeading from "@/components/section-heading";
import WorldMap, { WorldMapPin } from "@/components/ui/world-map";
import infiniteC from "../../public/images/infiniteC.png";
import infiniteF from "../../public/images/infiniteF.png";
import infiniteH from "../../public/images/infiniteH.png";

const values = [
  {
    index: "01",
    title: "Engineering-first",
    description:
      "We build with production-grade code from day one — not a prototype dressed up for a demo, then rebuilt later at cost to you.",
  },
  {
    index: "02",
    title: "Full ownership",
    description:
      "One team across design, development, AI and data. No handoffs between agencies, no dropped context, no finger-pointing.",
  },
  {
    index: "03",
    title: "Built to scale",
    description:
      "Every system is architected for the business you're building toward, not just the one you have today.",
  },
  {
    index: "04",
    title: "Direct communication",
    description:
      "You talk to the person building it. No account managers relaying messages between you and the engineers.",
  },
];

export default function StudioPage() {
  return (
    <main className="p-10 w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Navbar />

      {/* INTRO */}
      <section className="relative overflow-hidden pt-20 pb-20 md:pt-36 md:pb-28">
        <div className="container-edge relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold/60" />
                <span className="eyebrow">Studio</span>
              </div>
              <div>
              <h1 className="absolute font-display text-4xl font-semibold leading-[1.1] tracking-tight text-bone md:text-5xl z-10">
                          We are a technology studio  built <br />out of Nairobi.
              </h1>
                <motion.img
                   src={infiniteC.src}
                   alt="Custos Stator 3D render"
                   className="relative w-[160px] sm:w-[200px] lg:w-[230px] z-0 opacity-60"
                   animate={{ y: [-6, 6], x: [-3, 3] }}
                   transition={{
                     repeat: Infinity,
                     repeatType: "mirror",
                     duration: 10,
                     ease: "easeInOut",
                   }}
               />
            </div>
               <p className="pt-4 mt-6 text-lg leading-relaxed text-bone/60">
                Custos Stator Technologies designs and builds the systems
                businesses run on — web platforms, applied AI, and geospatial
                intelligence — engineered by one team, end to end.
              </p>
              <p className="mt-4 text-base leading-relaxed text-bone/50">
                The name is Latin: <em>custos</em>, guardian; <em>stator</em>,
                that which stands firm. It&apos;s a fitting brief for what we build —
                infrastructure meant to hold weight long after launch day.
              </p>
            </div>

            {/* World map background, layered behind the calm monogram + render */}
<div className="relative flex h-[260px] items-center justify-center overflow-hidden sm:h-[320px] lg:h-[380px]">
  <WorldMap />

 
  <WorldMapPin />
  {/* Rendered last so the pin + label always sit on top of the ring/monogram */}
  
</div>

          </div>
        </div>
      </section>

      {/* WHAT WE VALUE */}
      <section className="relative overflow-hidden border-t border-white/10 bg-umber/30 py-20 md:py-28">
        <motion.img
          src={infiniteF.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -left-16 top-16 hidden w-[180px] opacity-40 lg:block lg:w-[210px]"
          animate={{ y: [-8, 8], x: [-4, 4] }}
          transition={{
            repeat: Infinity,
            repeatType: "mirror",
            duration: 8,
            ease: "easeInOut",
          }}
        />
        <div className="container-edge relative z-10">
          <SectionHeading
            eyebrow="How we work"
            title="Four things we don't compromise on."
          />
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.index} className="bg-void p-8 md:p-10">
                <span className="fig-label text-gold/60">{v.index}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-bone">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/55">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PERSPECTIVE */}
      <section className="relative overflow-hidden border-t border-white/10 py-20 md:py-28">
        <motion.img
          src={infiniteH.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute right-[-40px] top-4 hidden w-[210px] rotate-[10deg] opacity-40 lg:block lg:w-[240px]"
          animate={{ y: [8, -8], x: [4, -4] }}
          transition={{
            repeat: Infinity,
            repeatType: "mirror",
            duration: 8,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
        <div className="container-edge relative z-10 max-w-2xl">
          <span className="eyebrow">Why Nairobi</span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-bone md:text-4xl">
            Serious technical work doesn&apos;t need to be imported.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-bone/60">
            There&apos;s a habit of treating local technical work as a stopgap
            until you can afford an overseas agency. We think that&apos;s backwards.
            The businesses that will define this decade of growth in East
            Africa need infrastructure built by people who understand the
            market, the constraints, and the ambition — built locally, to a
            standard that competes anywhere.
          </p>
          <Link
            href="/services"
            className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-bright"
          >
            See what we build <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-white/10 bg-void py-24 text-center px-14">
        <div
          aria-hidden
          className="shutter-mask pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url('/images/nice4.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-noise" />

        <div className="container-edge relative z-10">
          <h2 className="font-display text-lg font-semibold leading-tight text-bone md:text-4xl">
            Get in touch
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-3xl leading-relaxed text-bone/80">
            Let&apos;s talk about what you&apos;re building.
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
                Start a Project <ArrowUpRight className="h-3.5 w-3.5" />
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
              --bar-width: 34px;
            }
            50% {
              --bar-width: 6px;
            }
          }
        `}</style>
      </section>

      <Footer />
    </main>
  );
}