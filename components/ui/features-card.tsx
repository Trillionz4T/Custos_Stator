'use client';

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Sparkles,
  Terminal,
  Lightbulb,
  Cpu,
  Layers,
  Box,
  Layout,
  BarChart3,
  Palette,
  Map,
} from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

// Shared card chrome — mirrors the GridItem treatment used in WebsiteDesign:
// outer rounded-2xl/3xl border wrapper + GlowingEffect, inner rounded-xl
// panel with the dark:shadow glow. Padding is configurable per-card since
// the bottom stat tiles are smaller than the main bento cards.
const BentoCard = ({
  className,
  padding = "p-6",
  children,
}: {
  className?: string;
  padding?: string;
  children: React.ReactNode;
}) => (
  <div
    className={cn(
      "group relative h-full rounded-2xl border border-zinc-800 p-2 transition-all duration-300 hover:border-zinc-700 md:rounded-3xl md:p-3",
      className
    )}
  >
    <GlowingEffect
      spread={40}
      glow={true}
      disabled={false}
      proximity={64}
      inactiveZone={0.01}
    />
    <div
      className={cn(
        "border-0.75 relative flex h-full flex-col overflow-hidden rounded-xl border-zinc-800 bg-zinc-950 dark:shadow-[0px_0px_27px_0px_#2D2D2D]",
        padding
      )}
    >
      {children}
    </div>
  </div>
);

// Icon box — matches GridItem's bordered icon container (no fill, just a
// hairline border) instead of the old solid bg-zinc-800 chip.
const IconBox = ({ children }: { children: React.ReactNode }) => (
  <div className="w-fit rounded-lg border border-zinc-700 p-2">{children}</div>
);

export const Component = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedMetric, setSelectedMetric] = useState(0);

  const features = [
    {
      id: 0,
      title: "Web Development",
      desc: "From single-page brand sites to full-stack platforms with auth, dashboards, and databases — engineered to turn visitors into clients from the first click.",
      icon: Box,
      stat: "150+",
    },
    {
      id: 1,
      title: "AI & Machine Learning",
      desc: "Custom models, predictive systems, and intelligent automation — from document to data classification — turning raw data into decisions you can act on.",
      icon: Cpu,
      stat: "40+",
    },
    {
      id: 2,
      title: "GIS & Geospatial",
      desc: "County-level land and resource intelligence — mapped, modeled, and visualized so partners can make confident, evidence-backed decisions on the ground.",
      icon: Map,
      stat: "County-level",
    },
    {
      id: 3,
      title: "Web Design",
      desc: "Cohesive brand identities and the websites that carry them, from wordmark to homepage — so nothing feels bolted on afterward.",
      icon: Sparkles,
      stat: "End-to-end",
    },
    {
      id: 4,
      title: "UI/UX Design",
      desc: "Wireframes, prototypes, and interaction design grounded in how people actually move through a product — not just how it looks in a mockup.",
      icon: Layout,
      stat: "User-first",
    },
  ];

  const metrics = [
    { label: "Projects Shipped", value: "20+", unit: "", trend: "+24%" },
    { label: "Client Retention", value: "94", unit: "%", trend: "+5%" },
    { label: "Avg. Timeline", value: "4", unit: "weeks", trend: "-15%" },
    { label: "Satisfaction", value: "4.9", unit: "/5", trend: "+0.3" },
  ];

  // Reference SVGs from your public/ folder
  // Files in public/icons/ are served at /icons/filename.svg
  const integrations = [
    { name: "React", src: "/icons/react.svg" },
    { name: "Next.js", src: "/icons/next-js.svg" },
    { name: "Python", src: "/icons/python.svg" },
    { name: "Figma", src: "/icons/figma.svg" },
    { name: "ArcGIS", src: "/icons/arcgis.svg" },
    { name: "TensorFlow", src: "/icons/tensorflow.svg" },
    { name: "Pytorch", src: "/icons/pytorch.svg" },
    { name: "Redis", src: "/icons/redis.svg" },
    { name: "Tailwind", src: "/icons/tailwind.svg" },
    { name: "Numpy", src: "/icons/numpy.svg" },
    { name: "Pandas", src: "/icons/pandas.svg" },
    { name: "Celery", src: "/icons/celery.svg" },
  ];

  const codeExample = `// Start your project
const project = new Agency({
  services: ["web", "ai", "gis", "design"],
  approach: "user-first",
  timeline: "agile"
});

await project.launch();
// ✓ Delivered in 6 weeks`;

  const activeFeature = features[activeTab];

  return (
    <section className="w-full bg-black py-24 px-4 md:px-8 text-white font-sans antialiased overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        {/* Hero Header */}
        <div className="flex flex-col gap-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 w-fit">
            <Palette className="w-4 h-4 text-white" />
            <span className="text-xs font-semibold tracking-wider text-zinc-300">
              Full-Service Digital Agency
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-black via-[#f6c055f4] to-[#ffe6b3] bg-opacity-50">
            Engineered to Perform, Designed to Convert
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
            From web platforms to AI systems and geospatial intelligence — we design, build, and ship products that work in the real world, not just in a mockup.
          </p>
        </div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[280px]">

          {/* Large Hero Card - Interactive Features */}
          <BentoCard className="md:col-span-2 md:row-span-2" padding="p-8">
            <div className="flex h-full flex-col justify-between">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-semibold">
                  <Lightbulb className="w-3.5 h-3.5" />
                  Authentic Expertise
                </div>
                <h3 className="text-3xl font-bold tracking-tight mb-2 text-white">What We Do</h3>
                <p className="text-sm text-zinc-400 py-2">
                  Explore our core services
                </p>
              </div>

              {/* Feature Selector Grid */}
              <div className="grid grid-cols-2 gap-3 relative z-10">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  const isActive = activeTab === feature.id;
                  return (
                    <button
                      key={feature.id}
                      onClick={() => setActiveTab(feature.id)}
                      className={cn(
                        "group/card relative overflow-hidden rounded-xl p-4 border transition-all duration-300 flex flex-col",
                        isActive
                          ? "bg-zinc-800 border-zinc-600"
                          : "bg-zinc-900 border-zinc-800 hover:border-zinc-700"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-5 h-5 mb-2 transition-colors",
                          isActive ? "text-white" : "text-zinc-500"
                        )}
                      />
                      <span className="text-xs font-bold text-white text-left">{feature.title}</span>
                      <span className="text-[10px] text-zinc-400 text-left mt-1 line-clamp-1">
                        {feature.stat}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Content Area */}
              <div className="relative z-10 mt-6 p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                <div className="flex-1">
                  <p className="text-xs font-mono text-zinc-500 mb-1">Selected:</p>
                  <p className="text-lg font-bold text-white">{activeFeature.title}</p>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{activeFeature.desc}</p>
                </div>
                <div className="text-3xl font-bold font-mono text-white mt-3">
                  {activeFeature.stat}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Metrics Card */}
          <BentoCard>
            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-center justify-between mb-4">
                <IconBox>
                  <BarChart3 className="w-5 h-5 text-white" />
                </IconBox>
                <span className="text-xs px-2 py-1 rounded-lg bg-zinc-800 text-zinc-300 font-semibold">
                  Track Record
                </span>
              </div>
              <h3 className="text-sm font-bold text-white mb-1">Performance</h3>
              <p className="text-xs text-zinc-400 mb-4">Agency metrics</p>

              <div className="space-y-2">
                {metrics.map((metric, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedMetric(idx)}
                    className={cn(
                      "w-full text-left p-2 rounded-lg transition-all duration-200 border",
                      selectedMetric === idx
                        ? "bg-zinc-800 border-zinc-600"
                        : "bg-zinc-900 border-zinc-800 hover:border-zinc-700"
                    )}
                  >
                    <p className="text-[10px] text-zinc-400">{metric.label}</p>
                    <div className="flex items-baseline justify-between mt-0.5">
                      <span className="text-sm font-bold text-white">{metric.value}</span>
                      <span className="text-[10px] text-zinc-300 font-semibold">
                        {metric.trend}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Integrations Card */}
          <BentoCard>
            <div className="relative z-10">
              <IconBox>
                <Layers className="w-5 h-5 text-white" />
              </IconBox>
              <h3 className="text-sm font-bold text-white mb-1 mt-4">Stack</h3>
              <p className="text-xs text-zinc-400 mb-4">Some of the tools we work with</p>

              <div className="grid grid-cols-4 gap-3">
                {integrations.map((int, idx) => (
                  <div
                    key={idx}
                    className="group/int p-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-200 flex flex-col items-center gap-2 cursor-pointer"
                  >
                    {/* SVG from public folder */}
                    <img
                      src={int.src}
                      alt={int.name}
                      className="w-6 h-6 object-contain group-hover/int:scale-125 transition-transform duration-200"
                    />
                    <p className="text-[9px] text-zinc-500 text-center">{int.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Terminal Demo Card */}
          <BentoCard className="md:col-span-2">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <IconBox>
                  <Terminal className="w-5 h-5 text-white" />
                </IconBox>
                <h3 className="text-sm font-bold text-white">Project Kickoff</h3>
              </div>

              <div className="bg-black border border-zinc-800 rounded-lg p-4 font-mono text-[12px] leading-relaxed overflow-auto max-h-32 scrollbar-hide">
                {codeExample.split("\n").map((line, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-zinc-600 select-none w-6 text-right">{idx + 1}</span>
                    <span
                      className={cn(
                        line.includes("//")
                          ? "text-zinc-600"
                          : line.includes("✓")
                          ? "text-zinc-300"
                          : line.includes("const") || line.includes("await")
                          ? "text-zinc-200"
                          : "text-zinc-300"
                      )}
                    >
                      {line}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </BentoCard>

        </div>

        {/* Service Cards — same 5 services as the GridItem row further down
            the page, surfaced here too in place of the old stat tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <BentoCard key={feature.id} padding="p-5">
                <IconBox>
                  <Icon className="w-4 h-4 text-white" />
                </IconBox>
                <p className="text-sm font-bold text-white mt-4">{feature.title}</p>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                  {feature.desc}
                </p>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Component;