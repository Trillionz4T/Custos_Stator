"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { PiCheckCircleFill } from "react-icons/pi";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import infiniteD from "../../public/images/infiniteD.png";

const packages = [
  {
    name: "Business",
    tagline: "The foundation",
    price: "70,000",
    unit: "one-time, from",
    description:
      "An 8–12 page site built to represent an established business properly — portfolio, contact, and the analytics to see what's working.",
    features: [
      "8–12 pages",
      "Mobile responsive",
      "Portfolio / project gallery",
      "Contact & inquiry forms",
      "Analytics setup",
      "Basic SEO foundation",
    ],
    highlight: false,
    cta: "Request this package",
    query: "budget=business",
  },
  {
    name: "Premium",
    tagline: "The favorite",
    price: "140,000",
    unit: "one-time, from",
    description:
      "Full brand identity plus a site built around a real system — portfolio or property management, advanced SEO, and room to grow.",
    features: [
      "Everything in Business",
      "Full brand identity + site",
      "Property / portfolio system",
      "Advanced SEO strategy",
      "Priority build queue",
      "Launch support",
    ],
    highlight: true,
    cta: "Request this package",
    query: "budget=premium",
  },
  {
    name: "Enterprise",
    tagline: "The full build",
    price: "200,000",
    unit: "one-time, from",
    description:
      "A complete operating system for the business — payments, CRM, and a client portal, scoped around how your team actually works.",
    features: [
      "Everything in Premium",
      "Payment gateway integration",
      "CRM integration",
      "Client portal",
      "Dedicated project lead",
      "Unlimited revisions",
    ],
    highlight: false,
    cta: "Talk to us",
    query: "budget=enterprise",
  },
];

const retainers = [
  {
    name: "Hosting & Maintenance",
    price: "2,000 – 6,000",
    detail: "Uptime monitoring, updates, and minor fixes handled monthly.",
    tag: "Most popular",
  },
  {
    name: "SEO Monitoring & Reporting",
    price: "6,000 – 10,000",
    detail: "Monthly performance tracking with a clear, readable report.",
  },
  {
    name: "Domain & Business Email",
    price: "2,000 – 3,000",
    detail: "Renewals and management handled so nothing lapses.",
    tag: "Best value",
  },
];

// Warm bronze → gold → champagne metallic sheen, reusing the same `animate-shimmer`
// keyframe already driving the shimmer button on the Studio page's CTA.
const shimmerGold =
  "bg-[linear-gradient(110deg,#3d2b12,35%,#d4af5a,50%,#f5ecd6,60%,#d4af5a,75%,#3d2b12)] bg-[length:200%_100%] animate-shimmer text-void";

const Pricing = () => {
  return (
    <main className="p-10 relative w-full overflow-hidden bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      {/* Faint ambient glow — a hint of gold, not a wash of it */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,90,0.06),transparent_60%)]"
      />

      <div className="relative z-10">
        <Navbar />
      </div>

      <section className="relative z-10 overflow-hidden pt-16 pb-16 md:pt-24 md:pb-20">
        <motion.img
          src={infiniteD.src}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -top-8 right-[-30px] hidden w-[150px] opacity-25 lg:block"
          animate={{ y: [-8, 8] }}
          transition={{ repeat: Infinity, repeatType: "mirror", duration: 7, ease: "easeInOut" }}
        />

        <div className="container-edge relative z-10 text-center">
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="eyebrow">Pricing</span>
          </div>
          <h1 className="mx-auto font-display text-4xl font-semibold leading-[1.08] tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400/60 md:text-6xl">
            Straightforward packages.
            <br />
            Scoped to what you actually need.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/60">
            Every quote is scoped to your project on a call — these are the
            starting points, contact us for accurate pricing.
          </p>
        </div>
      </section>

      <section className="container-edge relative z-10 pb-20">
        <div className="grid items-start gap-6 md:grid-cols-3">
          {packages.map((plan) => {
            const isPremium = plan.highlight;
            return (
              <div
                key={plan.name}
                className={`relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl border px-6 py-8 text-bone ${
                  isPremium
                    ? "border-gold/40 bg-umber/20 shadow-[0px_0px_32px_0px_rgba(212,175,90,0.12)]"
                    : "border-white/10 bg-void"
                }`}
              >
                {isPremium && (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-20 -right-20 z-0 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
                  />
                )}

                <div className="relative z-10">
                  <div
                    className={`mb-2 text-xs font-semibold uppercase tracking-wider ${
                      isPremium ? "text-gold" : "text-bone/40"
                    }`}
                  >
                    {plan.tagline}
                  </div>
                  <div className="flex items-center font-display text-3xl font-medium text-bone">
                    {plan.name}
                    {isPremium && (
                      <span
                        className={`ml-4 rounded-full px-3 py-1 text-xs font-semibold shadow-[0_0_16px_rgba(212,175,90,0.35)] ${shimmerGold}`}
                      >
                        Most popular
                      </span>
                    )}
                  </div>
                  <div className="pt-6 text-2xl text-bone">
                    KSh {plan.price}
                    <span className="ml-2 text-sm text-bone/45">{plan.unit}</span>
                  </div>
                  <div className="py-6 text-sm leading-relaxed text-bone/55">
                    {plan.description}
                  </div>

                  <ul>
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center space-x-2 py-2 text-base text-bone/80"
                      >
                        <PiCheckCircleFill
                          className={`mr-2 text-lg ${isPremium ? "text-gold" : "text-bone/40"}`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6">
                  <Link
                    href={
                      plan.name === "Enterprise"
                        ? "/contact"
                        : `/contact?${plan.query}`
                    }
                    className={
                      isPremium
                        ? `flex w-full items-center justify-center rounded-full py-2.5 font-semibold shadow-[0_0_28px_rgba(212,175,90,0.28)] transition-transform hover:scale-[1.02] ${shimmerGold}`
                        : "flex w-full items-center justify-center rounded-full border border-white/15 py-2 font-medium text-bone/80 transition-colors hover:border-gold/50 hover:text-bone"
                    }
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-edge relative z-10 pb-24">
        <h2 className="pb-10 text-center font-display text-3xl font-semibold text-bone md:text-4xl">
          Ongoing support, if you need it.
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {retainers.map((retainer) => (
            <div
              key={retainer.name}
              className="rounded-2xl border border-white/10 bg-umber/20 px-6 py-6 text-bone"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-lg font-medium">{retainer.name}</div>
                {retainer.tag && (
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${shimmerGold}`}
                  >
                    {retainer.tag}
                  </span>
                )}
              </div>
              <div className="pt-3 text-xl text-gold">
                KSh {retainer.price}
                <span className="ml-2 text-sm text-bone/45">/ month</span>
              </div>
              <div className="pt-3 text-sm text-bone/55">{retainer.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Pricing;