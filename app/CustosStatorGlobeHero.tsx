"use client";
import { Globe3D, GlobeMarker } from "@/components/ui/3d-globe";

const custosStatorMarkers: GlobeMarker[] = [
  {
    lat: -1.2921,
    lng: 36.8219,
    src: "https://assets.aceternity.com/avatars/1.webp",
    label: "Nairobi — HQ",
  },
  {
    lat: 6.5244,
    lng: 3.3792,
    src: "https://assets.aceternity.com/avatars/2.webp",
    label: "Lagos",
  },
  {
    lat: 5.6037,
    lng: -0.187,
    src: "https://assets.aceternity.com/avatars/3.webp",
    label: "Accra",
  },
  {
    lat: 30.0444,
    lng: 31.2357,
    src: "https://assets.aceternity.com/avatars/4.webp",
    label: "Cairo",
  },
  {
    lat: -26.2041,
    lng: 28.0473,
    src: "https://assets.aceternity.com/avatars/5.webp",
    label: "Johannesburg",
  },
  {
    lat: -1.9706,
    lng: 30.1044,
    src: "https://assets.aceternity.com/avatars/6.webp",
    label: "Kigali",
  },
  {
    lat: 9.025,
    lng: 38.7469,
    src: "https://assets.aceternity.com/avatars/7.webp",
    label: "Addis Ababa",
  },
  {
    lat: 51.5074,
    lng: -0.1278,
    src: "https://assets.aceternity.com/avatars/8.webp",
    label: "London",
  },
  {
    lat: 25.2048,
    lng: 55.2708,
    src: "https://assets.aceternity.com/avatars/9.webp",
    label: "Dubai",
  },
  {
    lat: 40.7128,
    lng: -74.006,
    src: "https://assets.aceternity.com/avatars/10.webp",
    label: "New York",
  },
  {
    lat: 1.3521,
    lng: 103.8198,
    src: "https://assets.aceternity.com/avatars/11.webp",
    label: "Singapore",
  },
];

export function CustosStatorGlobeHero() {
  return (
    <div className="relative mx-auto min-h-[460px] w-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 shadow-black/10 ring-black/10 md:min-h-[400px] dark:bg-neutral-950">
      <div className="relative z-10 p-4 pb-8 md:p-12">
        <h2 className="mb-4 max-w-2xl text-2xl font-extrabold tracking-tight text-balance text-neutral-900 md:text-5xl lg:text-6xl dark:text-white">
          Sovereign infrastructure, built from Nairobi outward.
        </h2>
        <p className="mt-2 max-w-lg text-balance text-neutral-600 md:mt-8 md:text-lg dark:text-neutral-400">
          Custos Stator Technologies delivers web development, AI/ML, and GIS solutions — engineered in Kenya,
          built for the continent.
        </p>

        <div className="pb-4 mt-4 flex gap-4 md:mt-8">
          <button className="flex cursor-pointer items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 font-medium text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring ring-white/20 ring-offset-2 ring-offset-neutral-900 transition-all duration-200 ring-inset hover:shadow-[0px_0px_20px_0px_rgba(255,255,255,0.4)_inset] hover:ring-white/40 active:scale-98">
            Book a Consultation
          </button>
          <button className="flex cursor-pointer items-center justify-center rounded-lg bg-white px-4 py-2 font-medium text-neutral-900 ring ring-neutral-200 transition-all duration-200 ring-inset hover:bg-neutral-50 hover:ring-neutral-300 active:scale-98">
            See Our Work
          </button>
        </div>
      </div>
      {/* Globe container - sized and positioned just for the globe */}
      <div className="absolute -right-72 -bottom-96 z-10 h-[640px] w-[640px] md:-bottom-80 md:h-[720px] md:w-[720px]">
        <Globe3D
          className="h-full w-full"
          markers={custosStatorMarkers}
          config={{
            atmosphereColor: "#4da6ff",
            atmosphereIntensity: 20,
            bumpScale: 5,
            autoRotateSpeed: 0.3,
          }}
          onMarkerClick={(marker) => {
            console.log("Clicked marker:", marker.label);
          }}
          onMarkerHover={(marker) => {
            if (marker) {
              console.log("Hovering:", marker.label);
            }
          }}
        />
      </div>
    </div>
  );
}

export default CustosStatorGlobeHero;