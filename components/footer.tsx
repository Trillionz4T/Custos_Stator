import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";

const columns = [
  {
    title: "Sitemap",
    links: [
      { href: "/services", label: "Services" },
      { href: "/work", label: "Work" },
      { href: "/studio", label: "Studio" },
      { href: "/pricing", label: "Pricing" },
      { href: "/process", label: "Process" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services#web", label: "Web Design & Development" },
      { href: "/services#soft", label: "Digital Software" },
      { href: "/services#ai", label: "AI & ML Systems" },
      { href: "/services#gis", label: "Geospatial Intelligence" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-void">
      <div className="container-edge px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div>
              <Link className="cursor-pointer" href="/">
                <Image
                  priority
                  src="/logo/logo2.svg"
                  alt="Logo"
                  width={100}
                  height={100}
                  className="h-10 w-10 rounded-full md:h-14 md:w-14"
                />
              </Link>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone/50">
              Web platforms, Digital Software, AI systems, and geospatial intelligence — engineered
              for businesses that build to last.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div className="fig-label mb-5">{col.title}</div>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-bone/60 transition-colors hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <div className="fig-label mb-5">Contact</div>
            <ul className="space-y-3 text-sm text-bone/60">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-bone/40" />
                <a
                  href="mailto:custos.stator@gmail.com"
                  className="transition-colors hover:text-gold"
                >
                  custos.stator@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bone/40" />
                <span>
                  Call : <br />
                  <Link href="/contact" className="transition-colors hover:text-gold">
                    +254 115-316-266
                  </Link>
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-bone/40" />
                <span>
                  Or : <br />
                  <Link href="/contact" className="transition-colors hover:text-gold">
                    +254 705-429-463
                  </Link>
                </span>
              </li>
              <li className="flex items-center gap-2 text-bone/60">
                <MapPin className="h-4 w-4 shrink-0 text-bone/40" />
                Nairobi, Kenya
              </li>
              <li className="flex items-center gap-2">
                <FaWhatsapp className="h-4 w-4 shrink-0 text-bone/40" />
                <a
                  href="https://wa.me/254115316266?text=Hi%20Custos%20Stator%2C%20I%27d%20like%20to%20talk%20about%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FaInstagram className="h-4 w-4 shrink-0 text-bone/40" />
                <a
                  href="https://www.instagram.com/custosstator/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold"
                >
                  Instagram
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-bone/40" />
                <Link href="/contact" className="transition-colors hover:text-gold">
                  Book a call →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant wordmark watermark — top edge a light grey, fading to near-black at the
          bottom, so it reads as emerging from shadow rather than a flat tint. */}
      <div
        aria-hidden
        className="relative h-[110px] w-full select-none overflow-hidden sm:h-[150px] md:h-[190px] lg:h-[230px]"
      >
        <span
          className="absolute inset-0 flex items-center justify-center whitespace-nowrap font-display text-[80px] font-black leading-none tracking-tighter sm:text-[50px] md:text-[200px] lg:text-[200px]"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 55%, rgba(255,255,255,0.01) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
          }}
        >
          CUSTOS STATOR
        </span>
      </div>

      <div className="container-edge px-10">
        <div className="flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-8 pb-10 md:flex-row md:items-center">
          <p className="font-mono text-[11px] tracking-wide text-bone/35">
             © {new Date().getFullYear()} Custos Stator Technologies. All rights reserved.
             <Link href="/legal" className="ml-3 underline decoration-white/20 underline-offset-2 transition-colors hover:text-gold hover:decoration-gold/40">
               Terms & Privacy
             </Link>
          </p>
          <p className="fig-label">Nairobi — 01°06′S 37°01′E</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;