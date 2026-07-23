"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeading from "@/components/section-heading";
import infiniteA from "../../public/images/infiniteA.png";
import infiniteD from "../../public/images/infiniteD.png";
import infiniteG from "../../public/images/infiniteG.png";
import niceThree from "../../public/images/nice2.0.png";
import infiniteI from "../../public/images/infiniteI.png";

// Hero preview stack — one image per project, in the same order as `projects` below.
// Swap these for real project screenshots whenever you have them.
import heroPreviewOne from "../../public/images/contractr.png";
import heroPreviewTwo from "../../public/images/benford.png";
import heroPreviewThree from "../../public/images/shalom.png";
import heroPreviewFour from "../../public/images/saas.png";

// next/image is a regular React component and forwards refs fine, so
// framer-motion can wrap it just like it would wrap a raw <img>. This gives
// us Next's automatic image optimization (resizing, lazy loading, LCP hints)
// without losing any of the animation.
const MotionImage = motion(Image);

const projects = [
  {
    index: "01",
    initial: "C",
    name: "Contractr",
    category: "Construction & Contracting Platform",
    description:
      "A platform built for construction contractors to manage projects, clients and bids in one place — replacing spreadsheets and WhatsApp threads with a proper system.",
    tags: ["Next.js 15", "Web Platform", "Enterprise Tier"],
    // Placeholder — drop the real file into /public/videos once it exists.
    video: "/videos/contractr.mp4",
  },
  {
    index: "02",
    initial: "B",
    name: "Benford Edition",
    category: "Full-Stack Real Estate Platform",
    description:
      "An end-to-end real estate platform covering listings, client accounts and secure authentication — built as a full production system, not a template.",
    tags: ["React · Express · Prisma", "MongoDB · Auth0", "Enterprise Tier"],
    video: "/videos/benford.mp4",
  },
  {
    index: "03",
    initial: "S",
    name: "Shalom Kiriinya",
    category: "Architecture Studio Portfolio",
    description:
      "A portfolio site for an architecture practice, built around a procedural 3D hero and six distinct routes — designed to feel closer to a design object than a brochure site.",
    tags: ["React · Three.js", "React Three Fiber", "Premium Tier"],
    video: "/videos/shalom.mp4",
  },
  {
    index: "04",
    initial: "L",
    name: "SAAS Landing Page",
    category: "SaaS Landing Page",
    description:
      "A landing page for a SaaS platform, built to showcase the product and its features, with a focus on high-end design and user experience.",
    tags: ["Next.js 15", "Landing Page", "Business Tier"],
    video: "/videos/saas.mp4",
  },
];

// One render per project, cycled for variety.
const projectVisuals = [infiniteA, infiniteD, infiniteG, niceThree];

// One preview image per project, same order as `projects`.
const heroPreviewImages = [
  heroPreviewOne,
  heroPreviewTwo,
  heroPreviewThree,
  heroPreviewFour,
];

// Only loads and plays once scrolled near/into view; pauses (and keeps
// bandwidth free) the moment it leaves. Nothing is fetched until then.
function LazyPreviewVideo({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Defer the network request itself until the card is actually
          // about to be seen, not just mounted.
          if (!loadedRef.current) {
            video.src = src;
            loadedRef.current = true;
          }
          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {
              // Autoplay can be blocked before the user has interacted
              // with the page at all — safe to ignore, it'll retry on
              // the next intersection change.
            });
          }
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.4,
        rootMargin: "200px 0px", // start loading slightly before it's on screen
      },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      className={className}
    >
      Your browser doesn&apos;t support embedded video.
    </video>
  );
}

export default function WorkPage() {
  return (
    <main className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden px-6">
      <Navbar />

      <section className="relative overflow-hidden pt-16 pb-16 md:pt-24 md:pb-20">
        {/* Hero accent — a slow, continuous spin, like a piece turning on a plinth */}
        <MotionImage
          src={infiniteI}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -top-10 right-[-40px] hidden h-auto w-[170px] opacity-70 md:block lg:w-[200px]"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        />
        <div className="container-edge relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-gold/60" />
                <span className="eyebrow">Sample Work</span>
              </div>
              <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-bone md:text-6xl">
                Four builds. Four different problems.
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-bone/60">
                A sample of platforms built end to end — from interface down to
                the database. Full case studies available on request.
              </p>
            </div>

            {/* Fanned project preview cards — the "slit" stack, one image per project */}
            <div className="relative hidden h-[300px] w-[380px] items-center justify-center lg:flex">
              {projects.map((project, i) => (
                <motion.div
                  key={project.name}
                  className="absolute h-[230px] w-[160px] overflow-hidden rounded-xl border border-white/15 shadow-2xl"
                  style={{
                    rotate: (i - 1.5) * 9,
                    x: (i - 1.5) * 62,
                    zIndex: i,
                  }}
                  whileHover={{ y: -16, zIndex: 20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Image
                    src={heroPreviewImages[i]}
                    alt={`${project.name} preview`}
                    fill
                    sizes="160px"
                    className="object-cover"
                    priority={i === 0}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-white/10">
        {projects.map((project, i) => {
          const reversed = i % 2 === 1;
          return (
            <section
              key={project.name}
              className={`border-b border-white/10 py-16 md:py-24 ${
                reversed ? "bg-umber/20" : ""
              }`}
            >
              <div className="container-edge">
                <div
                  className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Visual — large faint monogram behind a slowly spinning render */}
                  <div className="relative flex h-[260px] items-center justify-center overflow-hidden sm:h-[320px] lg:h-[380px]">
                    <span
                      aria-hidden
                      className="pointer-events-none select-none font-display text-[200px] font-bold leading-none text-white/[0.05] sm:text-[260px]"
                    >
                      {project.initial}
                    </span>
                    <MotionImage
                      src={projectVisuals[i % projectVisuals.length]}
                      alt={`${project.name} — 3D render`}
                      className="absolute h-auto w-[150px] sm:w-[190px] lg:w-[220px]"
                      animate={{
                        rotate: reversed ? [0, -360] : [0, 360],
                        y: [-10, 10],
                      }}
                      transition={{
                        rotate: { repeat: Infinity, duration: 24, ease: "linear" },
                        y: {
                          repeat: Infinity,
                          repeatType: "mirror",
                          duration: 4,
                          ease: "easeInOut",
                        },
                      }}
                    />
                  </div>

                  {/* Text + video preview, side by side on larger screens */}
                  <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
                    <div className="max-w-md">
                      <span className="fig-label text-gold/60">{project.index}</span>
                      <h2 className="mt-4 font-display text-4xl font-bold leading-[0.95] tracking-tight text-bone md:text-6xl">
                        {project.name}
                      </h2>
                      <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-bone/40">
                        {project.category}
                      </p>
                      <p className="mt-6 text-base leading-relaxed text-bone/60">
                        {project.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-bone/50"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Video preview — placeholder path, drop the real file into /public/videos.
                        Only loads/plays once this card scrolls into view. */}
                    <div className="w-full shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white/5 shadow-xl lg:w-[320px] xl:w-[380px] 2xl:w-[600px]">
                      <LazyPreviewVideo
                        src={project.video}
                        className="aspect-video h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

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
    <h2 className="font-display text-3xl font-semibold leading-tight text-bone md:text-4xl">
      Your project could be next
    </h2>
    <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/80">
      Let&apos;s scope what you&apos;re building.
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