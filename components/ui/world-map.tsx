"use client";

import { useMemo } from "react";
import DottedMap from "dotted-map";

// Nairobi — fixed once here so the dot-map, the pin, and the label all agree on the same point
const NAIROBI = { lat: -1.2921, lng: 36.8219 };

function projectPoint(lat: number, lng: number) {
  const x = (lng + 180) * (800 / 360);
  const y = (90 - lat) * (400 / 180);
  return { x, y };
}

const PIN = projectPoint(NAIROBI.lat, NAIROBI.lng);
const PIN_X_PCT = (PIN.x / 800) * 100;
const PIN_Y_PCT = (PIN.y / 400) * 100;

interface WorldMapProps {
  className?: string;
}

/** Background layer — dot-grid texture + ambient glow. Stays behind whatever else sits in the box. */
export default function WorldMap({ className = "" }: WorldMapProps) {
  const svgMap = useMemo(() => {
    const map = new DottedMap({ height: 100, grid: "diagonal" });
    return map.getSVG({
      radius: 0.22,
      color: "#FFFFFF26",
      shape: "circle",
      backgroundColor: "transparent",
    });
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 select-none ${className}`}>
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,white_15%,white_85%,transparent)]"
        alt=""
        draggable={false}
      />

      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${PIN_X_PCT}% ${PIN_Y_PCT}%, rgba(212,175,90,0.14), transparent 55%)`,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 45%, rgba(0,0,0,0.5) 100%)",
        }}
      />
    </div>
  );
}

/** Foreground layer — pin, pulse, and "We are here" label. Render this AFTER any other
    visuals in the same box so it stacks on top (plain DOM order, no z-index needed). */
export function WorldMapPin({ label = "We are here" }: { label?: string }) {
  return (
    <svg
      viewBox="0 0 800 400"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full select-none overflow-visible"
    >
      {/* Angled leader line from label to pin */}
      <line
        x1={PIN.x - 22}
        y1={PIN.y - 36}
        x2={PIN.x}
        y2={PIN.y}
        stroke="rgba(212,175,90,0.6)"
        strokeWidth="1.5"
      />

      {/* Pulse rings — native SVG <animate>, same technique as the working dotted-map demo,
          so it can't drift out of alignment the way a CSS transform-origin can. */}
      <circle cx={PIN.x} cy={PIN.y} r={4} fill="#d4af5a">
        <animate attributeName="r" from="4" to="20" dur="2.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="0.6" to="0" dur="2.2s" repeatCount="indefinite" />
      </circle>
      <circle cx={PIN.x} cy={PIN.y} r={4} fill="#d4af5a">
        <animate
          attributeName="r"
          from="4"
          to="20"
          dur="2.2s"
          begin="1.1s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          from="0.6"
          to="0"
          dur="2.2s"
          begin="1.1s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Solid core dot, drawn last so it sits above both expanding rings */}
      <circle cx={PIN.x} cy={PIN.y} r={4} fill="#d4af5a" />

      <foreignObject x={PIN.x - 76} y={PIN.y - 68} width="150" height="34">
        <div xmlns="http://www.w3.org/1999/xhtml" className="flex justify-end pr-1">
          <span className="whitespace-nowrap rounded-full border border-white/15 bg-void/90 px-3 py-1 text-[11px] font-medium text-bone shadow-lg">
            {label}
          </span>
        </div>
      </foreignObject>
    </svg>
  );
}