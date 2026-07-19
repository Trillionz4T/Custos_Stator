'use client'

import Image from "next/image"
import { Box, Lock, Search, Settings, Sparkles } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { ContainerTextFlip } from "@/components/ui/container-text-flip";

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={`min-h-[14rem] list-none ${area}`}>
      <div className="relative h-full rounded-2xl border p-2 md:rounded-3xl md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="border-0.75 relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-6 dark:shadow-[0px_0px_27px_0px_#2D2D2D]">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border border-gray-600 p-2">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="-tracking-4 pt-0.5 font-sans text-xl/[1.375rem] font-semibold text-balance text-black md:text-2xl/[1.875rem] dark:text-white">
                {title}
              </h3>
              <h2 className="font-sans text-sm/[1.125rem] text-black md:text-base/[1.375rem] dark:text-neutral-400 [&_b]:md:font-semibold [&_strong]:md:font-semibold">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

// Only the images actually rendered — trimmed from 12 to 8 (2 per column)
const showcaseImages = [
  "/display/1.jpeg",
  "/display/2.jpeg",
  "/display/4.jpeg",
  "/display/5.jpeg",
  "/display/7.jpeg",
  "/display/8.jpeg",
  "/display/10.jpeg",
  "/display/11.jpeg",
];

const WebsiteDesign = () => {
    return (   
    <div className="text-white">
  <div className="p-4 mx-auto relative z-10 w-full py-14 md:pt-20 px-2">
       <div className="text-4xl  md:text-7xl text-center bg-clip-text text-transparent bg-gradient-to-b from-black via-[#ffb92d] to-[#ffe6b3] bg-opacity-50">
               What we build <br /> <ContainerTextFlip
      words={["better", "modern", "to last"]}
    />. One build team.
      </div>
      <p className="mt-10 text-lg font-normal  text-neutral-300 max-w-lg text-center mx-auto px-4">
     Every engagement draws from the same underlying engineering — most studios cover one of these; but we run all under a single roof.
        </p>
        </div>

         <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
      <GridItem
        area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
        icon={<Box className="h-4 w-4 text-black dark:text-neutral-400" />}
        title="Web Development"
        description="From single-page brand sites to full-stack platforms with authentication, dashboards, and databases — we design, build, and ship production-grade web experiences, engineered to turn visitors into clients from the first click."
      />
 
      <GridItem
        area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
        icon={<Settings className="h-4 w-4 text-black dark:text-neutral-400" />}
        title="AI & Machine Learning"
        description="Custom models, predictive systems, and intelligent automation —  from document to data classification — engineered to turn raw data into decisions you can act on, not just a dashboard."
      />
 
      <GridItem
        area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
        icon={<Lock className="h-4 w-4 text-black dark:text-neutral-400" />}
        title="GIS & Geospatial Analysis"
        description="County-level land and resource intelligence — mapped, modeled, and visualized so government and enterprise partners can make confident, evidence-backed decisions on the ground."
      />
 
      <GridItem
        area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
        icon={<Sparkles className="h-4 w-4 text-black dark:text-neutral-400" />}
        title="Web Design"
        description="Your site and your mark should look like they were born together — we design cohesive brand identities and the websites that carry them, from wordmark to homepage, so nothing feels bolted on afterward."
      />
 
      <GridItem
        area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
        icon={<Search className="h-4 w-4 text-black dark:text-neutral-400" />}
        title="UI/UX Design"
        description="Wireframes, prototypes, and interaction design grounded in how people actually move through a product — not just how it looks in a mockup, but how it holds up once someone's clicking through it."
      />
    </ul>

      <div className="p-4 mx-auto relative z-10 w-full py-16 md:pt-20 px-2">
       <div className="text-4xl  md:text-7xl text-center bg-clip-text text-transparent bg-gradient-to-b from-black via-[#ffb92d] to-[#ffe6b3] bg-opacity-50">
               Working with Brands, Firms & Agencies across Real Estate, Construction, Architecture & Design
      </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 py-10 px-4">
           {showcaseImages.map((src, i) => (
                      <div key={src} className="relative aspect-square rounded-lg overflow-hidden">
                                 <Image
                                            fill
                                            priority={i < 4}
                                            sizes="(max-width: 768px) 45vw, 300px"
                                            className="object-cover"
                                            src={src}
                                            alt={`Custos Stator project showcase ${i + 1}`}
                                 />
                      </div>
           ))}
      </div>
   </div> );
}
 
export default WebsiteDesign;