"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { X } from "lucide-react";

interface DropDownMenuProps {
  onClose: () => void;
}

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/studio", label: "Studio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/process", label: "Process" },
];

const DropDownMenu: React.FC<DropDownMenuProps> = ({ onClose }) => {
  return (
    <AnimatePresence>
      <motion.div
        className="
          w-screen
          h-screen
          bg-gradient-to-b
          from-neutral-50
          to-yellow-50
          bg-opacity-50
          text-slate-300
          p-6
          fixed
          inset-0
          z-50
          rounded-t-3xl
          overflow-y-auto
        "
        initial={{ opacity: 0, y: "-80%" }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "-100%" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-end">
          <button onClick={onClose} aria-label="Close menu" className="cursor-pointer">
            <X className="w-8 h-8 text-black" />
          </button>
        </div>

        <div className="flex-col flex space-y-10 mt-10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="text-black text-2xl"
            >
              {link.label}
            </Link>
          ))}

          <Link href="/contact" onClick={onClose} className="text-black text-2xl">
            Contact
          </Link>

          <Link href="/book" onClick={onClose} className="text-black text-2xl">
            Book a call
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DropDownMenu;