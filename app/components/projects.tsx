"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";

const filters = ["All", "Commercial", "E-Design", "Residential"];

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// ratio = card shape (masonry look), category = filter tab
const projects = [
  { title: "Aurora Residence", category: "Residential", ratio: "aspect-[4/3]", image: u("photo-1586023492125-27b2c045efd7") },
  { title: "Lumen Workspace", category: "Commercial", ratio: "aspect-[4/5]", image: u("photo-1497366216548-37526070297c") },
  { title: "Marigold Villa", category: "Residential", ratio: "aspect-square", image: u("photo-1600585154340-be6161a56a0c") },
  { title: "Soft Sand Bedroom", category: "E-Design", ratio: "aspect-[4/5]", image: u("photo-1616594039964-ae9021a400a0") },
  { title: "The Linen Store", category: "Commercial", ratio: "aspect-[4/3]", image: u("photo-1441986300917-64674bd600d8") },
  { title: "Cedar Court Home", category: "Residential", ratio: "aspect-[4/5]", image: u("photo-1600566753190-17f0baa2a6c3") },
  { title: "Olive Living Concept", category: "E-Design", ratio: "aspect-square", image: u("photo-1615529182904-14819c35db37") },
  { title: "Brightside Studio", category: "Commercial", ratio: "aspect-[4/3]", image: u("photo-1497215728101-856f4ea42174") },
  { title: "Terrace Loft", category: "Residential", ratio: "aspect-[4/5]", image: u("photo-1600210492486-724fe5c67fb0") },
];

export default function Projects() {
  const [active, setActive] = useState("All");
  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <section id="projects" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Heading with watermark */}
        <div className="relative text-center">
          <span
            aria-hidden="true"
            className="font-heading pointer-events-none absolute inset-x-0 -top-3 select-none text-[64px] font-bold uppercase leading-none tracking-wide text-[#2B2420]/[0.05] sm:-top-6 sm:text-[110px] lg:text-[150px]"
          >
            Projects
          </span>

          <h2 className="font-heading relative text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-[#2B2420] sm:text-4xl xl:text-5xl">
            Interior design projects
          </h2>

          <div className="font-body relative mx-auto mt-6 max-w-[860px] space-y-2 text-[15px] leading-relaxed text-[#5C524A] sm:text-base">
            <p>
              Every project has its own requirements, design direction and challenges. At
              InterioNest, we focus on understanding your needs before developing a suitable
              design approach.
            </p>
            <p>
              Explore our portfolio to see how we approach different residential, commercial and
              hospitality interiors, from thoughtful layouts to carefully selected finishes.
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-12 sm:gap-x-10">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
              className={`font-body border-b-2 pb-1 text-[13px] font-semibold uppercase tracking-[0.15em] transition-colors sm:text-sm ${
                active === f
                  ? "border-[#B98A4A] text-[#B98A4A]"
                  : "border-transparent text-[#2B2420] hover:text-[#B98A4A]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="mt-8 columns-1 gap-3 sm:columns-2 lg:columns-3">
          {visible.map((p) => (
            <Link
              key={p.title}
              href="#contact"
              className={`group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-white ${p.ratio}`}
            >
              {/* Image shrinks on hover to make room for the caption */}
              <div className="absolute inset-x-0 top-0 bottom-0 overflow-hidden transition-all duration-500 group-hover:bottom-[88px] group-focus-visible:bottom-[88px] [@media(hover:none)]:bottom-[88px]">
                <Image
                  src={p.image}
                  alt={`${p.title} - ${p.category} interior`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Caption slides up */}
              <div className="absolute inset-x-0 bottom-0 flex h-[88px] translate-y-full flex-col items-center justify-center bg-white px-4 text-center transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0 [@media(hover:none)]:translate-y-0">
                <h3 className="font-heading flex items-center gap-2 text-xl font-semibold tracking-wide text-[#2B2420] sm:text-2xl">
                  {p.title}
                </h3>
                <p className="font-body mt-1 text-[11px] font-medium uppercase tracking-[0.15em] text-[#5C524A]">
                  {p.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}