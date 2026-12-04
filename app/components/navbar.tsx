"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/index";
import type { InterioNestHeaderData } from "@/data/index";
import { getIcon } from "./ui/icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  const data: InterioNestHeaderData = site.navbar;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 100 || !data?.navItems) {
        setActiveId("");
        return;
      }
      let current = "";
      for (const item of data.navItems) {
        const id = item.href.replace(/^#/, "");
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.href;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [data?.navItems]);

  if (!data) return null;

  const CloseIcon = getIcon("HiX");
  const MenuIcon = getIcon("HiMenuAlt3");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-300 ${
        scrolled ? "bg-[#F3ECE2] text-[#2B2420] shadow-sm" : "bg-transparent text-white"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1320px] items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-10 xl:px-6 ${
          scrolled ? "py-1.5" : "py-5"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="relative block h-18 w-[200px] sm:h-20 sm:w-[230px] md:h-22 lg:h-22 xl:h-24"
        >
          <Image
            src={data.logo.src}
            alt={data.logo.alt}
            fill
            priority
            sizes="230px"
            className="object-contain object-left"
          />
        </Link>

        {/* Desktop links */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-10">
            {data.navItems.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.href}
                  className={`font-body border-b-2 pb-1 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                    activeId === link.href
                      ? "border-[#B98A4A] text-[#B98A4A]"
                      : scrolled
                      ? "border-transparent text-[#2B2420] hover:text-[#B98A4A]"
                      : "border-transparent text-white hover:opacity-70"
                  }`}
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
          className={`text-3xl transition-colors md:hidden ${
            scrolled ? "text-[#2B2420]" : "text-white"
          }`}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`mx-4 overflow-hidden backdrop-blur-sm transition-all duration-300 sm:mx-6 md:hidden ${
          scrolled ? "bg-[#F3ECE2] border-t border-[#2B2420]/15" : "bg-black/80"
        } ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <ul className="flex flex-col px-6 py-4">
          {data.navItems.map((link) => (
            <li
              key={link.id}
              className={`border-b last:border-0 ${
                scrolled ? "border-[#2B2420]/15" : "border-white/15"
              }`}
            >
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-3 font-body text-[13px] font-medium uppercase tracking-[0.12em] transition-colors ${
                  activeId === link.href
                    ? "text-[#B98A4A]"
                    : scrolled
                    ? "text-[#2B2420] hover:text-[#B98A4A]"
                    : "text-white"
                }`}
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
