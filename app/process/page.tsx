"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeading from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import infiniteG from "../../public/images/infiniteG.png";
import infiniteC from "../../public/images/infiniteC.png";
import FAQS from "../faq";

const steps = [
  {
    index: "01",
    title: "Discovery call",
    description:
      "A short call to understand the problem you're solving, not just the feature list. We ask about the business, not just the build.",
  },
  {
    index: "02",
    title: "Scope & proposal",
    description:
      "You get a written scope, timeline, and fixed price before any work starts — no open-ended hourly billing, no surprises.",
  },
  {
    index: "03",
    title: "Design & build",
    description:
      "We build in stages with regular check-ins, so you see progress throughout — not just a reveal at the very end.",
  },
  {
    index: "04",
    title: "Launch",
    description:
      "Final testing, deployment, and a handover walkthrough so you know exactly how your own system works.",
  },
  {
    index: "05",
    title: "Ongoing support",
    description:
      "Optional retainers for hosting, maintenance, and monitoring — so the system keeps performing after launch day.",
  },
];


export default function ProcessPage() {
  return (
    <main className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden px-6">
      <Navbar />

      <section className="container-edge relative z-10 pt-16 pb-16 md:pt-24 md:pb-24">
        {/* Reveal-once on load, rather than an infinite loop — steps are a sequence, so the
            accent settles into place rather than idling forever. */}
        <motion.img
          src={infiniteG.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -top-6 right-[-30px] hidden w-[180px] rotate-[8deg] md:block"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <div className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="eyebrow">Process</span>
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-bone md:text-6xl">
            Five stages. No surprises.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-bone/60">
            Every project — regardless of size — moves through the same five
            stages, so you always know what&apos;s happening and what&apos;s next.
          </p>
        </div>
      </section>

      <section className="border-t border-white/10">
        {steps.map((step, i) => (
          <div
            key={step.index}
            className={`border-b border-white/10 ${i % 2 === 1 ? "bg-umber/20" : ""}`}
          >
            <motion.div
              className="container-edge flex flex-col gap-4 py-10 md:flex-row md:items-center md:gap-12 md:py-12"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.05 }}
            >
              <span className="font-display text-5xl font-bold text-white/10 md:w-24 md:text-6xl">
                {step.index}
              </span>
              <div className="max-w-xl">
                <h3 className="font-display text-2xl font-semibold text-bone">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-bone/55">
                  {step.description}
                </p>
              </div>
            </motion.div>
          </div>
        ))}
      </section>

      {/* FAQ */}
       <FAQS />

      <section className="relative overflow-hidden border-t border-white/10 bg-void py-24 text-center px-14">
  {/* Background image, visible only through animated diagonal slits */}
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
    <h2 className="font-display text-3xl leading-tight text-bone md:text-xl">
      Ready when you are
    </h2>
    <p className=" font-semibold mx-auto mt-6 max-w-xl text-4xl leading-relaxed text-bone/80">
      Start with a Discovery call.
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
            Book a Call <ArrowUpRight className="h-3.5 w-3.5" /> 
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