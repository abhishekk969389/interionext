"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Teams", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-4 py-5 sm:px-6 lg:px-10 xl:px-6">
        {/* Logo */}
        <Link href="/" className="relative block h-14 w-[200px] sm:h-16 md:h-20 lg:h-24 sm:w-[230px]">
          <Image
            src="/logo.png"
            alt="J Design Studio - Interior / Architecture"
            fill
            priority
            sizes="230px"
            className="object-contain object-left"
          />
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="font-body text-[13px] font-medium uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-70"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="text-3xl text-white md:hidden"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`mx-4 overflow-hidden bg-black/80 backdrop-blur-sm transition-all duration-300 sm:mx-6 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4">
          {navLinks.map((link) => (
            <li key={link.label} className="border-b border-white/15 last:border-0">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 font-body text-[13px] font-medium uppercase tracking-[0.12em] text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}