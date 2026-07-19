"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Globe } from "./Globe";
import { NoiseBackground } from "@/components/ui/noise-background";

const OurWork = () => {
  return (
    <section className="relative mt-16 h-[700px] w-full overflow-hidden rounded-3xl bg-[#f6f5f4] md:h-[800px] md:py-10">
      <div className="absolute inset-0">
        {/* Red block */}
        <div
          aria-hidden
          className="absolute right-0 top-[75%] md:top-1/2 z-0 h-[300px] w-[65%] -translate-y-1/2 bg-[#ffb92d] md:bottom-0 md:translate-y-0"
        />

        {/* Globe model */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 opacity-40 md:block
      bottom-0
      right-[12%]
      h-[520px]
      object-contain
      z-10"
        >
          <Globe />
        </div>

        {/* Wordmark */}
        <div className="absolute left-16 top-20 z-20">
          <h2 className="text-8xl font-black leading-none bg-clip-text text-transparent bg-gradient-to-b from-black via-[#ffb92d] to-[#ffe6b3] bg-opacity-50">
            custos
            <br /> stator.
          </h2>
        </div>
      </div>

      {/* Content — pt- pushed down to clear the wordmark above it */}
      <div className="container-edge relative z-10 mx-auto w-full p-4 pt-64 text-center md:pt-60">
        <h3 className="py-10 text-4xl text-black md:pb-8 md:text-7xl">
          Have a project worth building <br />
          properly?
        </h3>

        <p className="mx-auto mt-4 max-w-lg text-xl font-normal text-neutral-900">
          Tell us what you&apos;re building. We&apos;ll respond with a clear
          scope.
        </p>

        <div className="mt-10 flex justify-center">
          <NoiseBackground
            containerClassName="w-fit p-2 rounded-full mx-auto"
            gradientColors={[
              "rgb(255, 100, 150)",
              "rgb(100, 150, 255)",
              "rgb(255, 200, 100)",
            ]}
          >
            <Link
              href="/start-a-project"
              className="inline-flex h-full w-full items-center justify-center gap-1.5 rounded-full bg-linear-to-r from-neutral-100 via-neutral-100 to-white px-4 py-2 text-black shadow-[0px_2px_0px_0px_var(--color-neutral-50)_inset,0px_0.5px_1px_0px_var(--color-neutral-400)] transition-all duration-100 active:scale-[0.98] dark:from-black dark:via-black dark:to-neutral-900 dark:text-white dark:shadow-[0px_1px_0px_0px_var(--color-neutral-950)_inset,0px_1px_0px_0px_var(--color-neutral-800)]"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </NoiseBackground>
        </div>
      </div>
    </section>
  );
};

export default OurWork;