"use client";

import { InlineWidget } from "react-calendly";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import infiniteI from "../../public/images/infiniteI.png";

const Book = () => {
  return (
    <main className="w-full min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Navbar />

      <section className="relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16">
        {/* Loads in once and settles — a booking page doesn't need ambient motion competing
            with the calendar widget below it. */}
        <motion.img
          src={infiniteI.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -top-6 left-[-30px] hidden w-[140px] opacity-25 md:block"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 0.25, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        <div className="container-edge relative z-10 max-w-2xl text-center mx-auto">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="eyebrow">Book</span>
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400/60 md:text-6xl">
            Book a meeting
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-bone/60">
            Grab 15 minutes to walk through what you&apos;re building — no pitch
            deck required.
          </p>
        </div>
      </section>

      <section className="container-edge relative z-10 pb-20">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-lg border border-white/10">
          <InlineWidget url="https://calendly.com/custos-stator/discovery-call" />
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Book;