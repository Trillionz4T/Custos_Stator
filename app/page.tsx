'use client'

import Navbar from "@/components/navbar";
import SliderOne from "@/components/ui/slider";
import { Spotlight } from "@/components/ui/spotlight";
import { NoiseBackground } from "@/components/ui/noise-background";
import Image from "next/image";
import Link from "next/link";

import WebsiteDesign from "./website-design";
import CustosStatorGlobeHero from "./CustosStatorGlobeHero";
import Ourwork from "./OurWork";
import { InfiniteMovingCardsDemo } from "./snippets/infinite-moving-card-snippet";
import { ArrowUpRight } from "lucide-react";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import Footer from "@/components/footer";

const images = [
  "https://loremflickr.com/800/600/construction,architecture",
  "https://loremflickr.com/800/600/realestate,house",
  "https://loremflickr.com/800/600/architecture,blueprint",
  "https://loremflickr.com/800/600/technology,coding",
  "https://loremflickr.com/800/600/skyscraper,city",
  "https://loremflickr.com/800/600/modernbuilding",
  "https://loremflickr.com/800/600/interior,design",
  "https://loremflickr.com/800/600/construction,worker",
  "https://loremflickr.com/800/600/realestate,property",
  "https://loremflickr.com/800/600/architecturaldesign",
  "https://loremflickr.com/800/600/crane,construction",
  "https://loremflickr.com/800/600/smarthome,technology",
  "https://loremflickr.com/800/600/luxuryhome",
  "https://loremflickr.com/800/600/drone,construction",
  "https://loremflickr.com/800/600/geospatial,map",
  "https://loremflickr.com/800/600/datacenter,server",
  "https://loremflickr.com/800/600/urbanplanning",
  "https://loremflickr.com/800/600/concretebuilding",
  "https://loremflickr.com/800/600/architect,office",
  "https://loremflickr.com/800/600/bridge,engineering",
  "https://loremflickr.com/800/600/realestate,forsale",
  "https://loremflickr.com/800/600/circuitboard,tech",
  "https://loremflickr.com/800/600/glassbuilding",
  "https://loremflickr.com/800/600/constructionsite",
  "https://loremflickr.com/800/600/homeinterior",
  "https://loremflickr.com/800/600/3drendering,architecture",
  "https://loremflickr.com/800/600/steelstructure",
  "https://loremflickr.com/800/600/dashboard,analytics",
  "https://loremflickr.com/800/600/villa,realestate",
  "https://loremflickr.com/800/600/futuristic,city",
];

export default function Home() {
  return (
    <div className="w-full md:items-center md:justify-center bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
      <Navbar />

      <Spotlight className="hidden md:flex md:-top-80 left-80  " fill="white" />
      <div className="p-4 mx-auto relative z-10 w-full pt-10 md:pt-20 px-2">
        <div className="text-4xl py-15 md:text-7xl px-6 text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to bg-neutral-400 bg-opacity-50">
          We build the <br />
              <span className="text-gold">structural layer</span>
              <br />
              your business relies on
        </div>
        <p className="mt-16 mb-8 text-lg font-normal  text-neutral-300 max-w-lg text-center mx-auto px-4">
          Custos Stator Technologies designs and engineers web platforms,
              applied AI systems, and geospatial intelligence for businesses
              across Nairobi and beyond — built to hold weight, not just to launch.
        </p>

      <div className="mt-10 flex flex-wrap items-center gap-4">
      <NoiseBackground
        containerClassName="w-fit p-2 rounded-full mx-auto"
        gradientColors={[
          "rgb(255, 100, 150)",
          "rgb(100, 150, 255)",
          "rgb(255, 200, 100)",
        ]}
      >
        <Link href="/contact" className="h-full w-full cursor-pointer rounded-full bg-linear-to-r from-neutral-100 via-neutral-100 to-white px-4 py-2 text-black shadow-[0px_2px_0px_0px_var(--color-neutral-50)_inset,0px_0.5px_1px_0px_var(--color-neutral-400)] transition-all duration-100 active:scale-98 dark:from-black dark:via-black dark:to-neutral-900 dark:text-white dark:shadow-[0px_1px_0px_0px_var(--color-neutral-950)_inset,0px_1px_0px_0px_var(--color-neutral-800)] flex items-center justify-center">
          Start a project &rarr;
        </Link>
      </NoiseBackground>
    
      <NoiseBackground
        containerClassName="w-fit p-2 rounded-full mx-auto"
        gradientColors={[
          "rgb(255, 100, 150)",
          "rgb(100, 150, 255)",
          "rgb(255, 200, 100)",
        ]}
      >
        <Link href="/work" className="h-full w-full cursor-pointer rounded-full bg-linear-to-r from-neutral-100 via-neutral-100 to-white px-4 py-2 text-black shadow-[0px_2px_0px_0px_var(--color-neutral-50)_inset,0px_0.5px_1px_0px_var(--color-neutral-400)] transition-all duration-100 active:scale-98 dark:from-black dark:via-black dark:to-neutral-900 dark:text-white dark:shadow-[0px_1px_0px_0px_var(--color-neutral-950)_inset,0px_1px_0px_0px_var(--color-neutral-800)] flex items-center justify-center">
          See the Work
        </Link>
      </NoiseBackground>
      </div>
      
      <div className="my-10 rounded-3xl bg-gray-950/5 p-2 ring-1 ring-neutral-700/10 dark:bg-neutral-800">
      <ThreeDMarquee images={images} />
     </div>

        <div>
          <WebsiteDesign />
        </div>
       <div>
          <CustosStatorGlobeHero />
        </div> 
        <div>
          <Ourwork />
        </div>

        <InfiniteMovingCardsDemo />
        <Footer />
      </div>
    </div>
  );
}