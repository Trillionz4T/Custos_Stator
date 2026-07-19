"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AlignJustify, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DropDownMenu from "./drop-down-menu";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/process", label: "Process" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isDropDownVisible, setIsDropDownVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsDropDownVisible(false);
  }, [pathname]);

  const toggleDropDown = () => {
    setIsDropDownVisible((prev) => !prev);
  };

  const closeDropDown = () => {
    setIsDropDownVisible(false);
  };

  return (
    <div className={scrolled ? "bg-black/80 backdrop-blur-md" : ""}>
      <div className="p-6 md:p-10 flex items-center justify-between z-50 relative">
        <div>
          <Link className="cursor-pointer" href="/">
            <Image
              priority
              src="/logo/logo2.svg"
              alt="Logo"
              width={100}
              height={100}
              className="w-10 h-10 md:w-14 md:h-14 rounded-full"
            />
          </Link>
        </div>

        <div
          className="hidden 
            md:flex space-x-10 items-center
             text-slate-300 text-center 
             bg-clip-text text-transparent 
             bg-gradient-to-b from-neutral-50
              to bg-neutral-400 bg-opacity-50"
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-gray-50">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex md:hidden relative">
          {isDropDownVisible ? (
            <X
              onClick={toggleDropDown}
              className="w-8 h-8 text-slate-300 cursor-pointer"
            />
          ) : (
            <AlignJustify
              onClick={toggleDropDown}
              className="w-8 h-8 text-slate-300 cursor-pointer"
            />
          )}
          {isDropDownVisible && <DropDownMenu onClose={closeDropDown} />}
        </div>

        <div className="hidden md:flex">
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
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;