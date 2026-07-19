"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";

export function InfiniteMovingCardsDemo() {
  return (
    <div className="pt-10 pb-10 rounded-md flex flex-col antialiased my-4 dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <InfiniteMovingCards
        items={testimonials}
        direction="right"
        speed="slow"
      />
    </div>
  );
}

const testimonials = [
  {
    quote:
      "Custos Stator delivered a site that finally matches the scale of the projects we take on. Our clients see the portfolio and the professionalism before we even walk into the room now, and that's changed how negotiations start.",
    name: "Mr. Samson Manyara",
    title: "Director, TCA",
  },
  {
    quote:
      "What stood out was the attention to design language. The 3D visuals and the way the site moves feel like an extension of the work itself, not just a page listing it. It's rare to find developers who understand architecture as a discipline, not just a category.",
    name: "Shalom Kendi",
    title: "Architect",
  },
  {
    quote:
      "I came in not knowing much about what I needed, and left with a site that actually works for my business. The team was patient, explained every decision, and delivered on time without me having to chase anything.",
    name: "Mrs. Charity Kagwiria",
    title: "Business Person",
  },
  {
    quote:
      "We needed a real estate platform that could handle listings, admin operations, and client logins without falling over, and that's exactly what we got. The support after launch has been just as solid as the build itself.",
    name: "Mr. Benson Mireri",
    title: "Manager, Benford Homes",
  },
  {
    quote:
      "Custos Stator rebuilt our booking and inventory system from scratch and it just works now. No more double bookings, no more manual spreadsheets. It paid for itself within the first two months.",
    name: "Mr. Elias Wanjala",
    title: "Operations Director, CL Ltd",
  },
];