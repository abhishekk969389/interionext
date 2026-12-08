"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/index";
import type { InterioNestProjectsData } from "@/data/index";
import { FadeIn } from "./ui/motion";

export default function Projects() {
  const data: InterioNestProjectsData = site.projects;
  const [active, setActive] = useState(data?.filters?.[0] ?? "All");

  if (!data) return null;

  const visible = data.projects.filter(
    (p) => active === data.filters[0] || p.category === active
  );

  return (
    <section id="projects" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Heading with watermark */}
        <div className="relative text-center">
          <span
            aria-hidden="true"
            className="font-heading pointer-events-none absolute inset-x-0 -top-3 select-none text-[64px] font-bold uppercase leading-none tracking-wide text-[#2B2420]/[0.05] sm:-top-6 sm:text-[110px] lg:text-[150px]"
          >
            {data.watermark}
          </span>

          <FadeIn>
            <div className="relative mb-4 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-[#B98A4A]" />
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-[#B98A4A] lg:text-sm">
                {data.eyebrow}
              </span>
              <span className="h-px w-16 bg-[#B98A4A]" />
            </div>
            <h2 className="font-heading relative text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-[#2B2420] sm:text-4xl xl:text-5xl">
              {data.title}
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="font-body relative mx-auto mt-6 max-w-[560px] text-[15px] leading-relaxed text-[#5C524A] sm:text-base md:text-[18px]">
              {data.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Mobile filter dropdown */}
        <FadeIn delay={0.15} className="mt-10 sm:hidden">
          <select
            aria-label="Filter projects by category"
            value={active}
            onChange={(e) => setActive(e.target.value)}
            className="font-body w-full border border-[#2B2420]/20 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#2B2420] focus:border-[#B98A4A] focus:outline-none"
          >
            {data.filters.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </FadeIn>

        {/* Desktop filter tabs */}
        <FadeIn delay={0.15} className="mt-10 hidden flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-12 sm:flex sm:gap-x-10">
          {data.filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={active === f}
              onClick={() => setActive(f)}
              className={`font-body cursor-pointer border-b-2 pb-1 text-[13px] font-semibold uppercase tracking-[0.15em] transition-colors sm:text-sm ${active === f
                ? "border-[#B98A4A] text-[#B98A4A]"
                : "border-transparent text-[#2B2420] hover:text-[#B98A4A]"
                }`}
            >
              {f}
            </button>
          ))}
        </FadeIn>

        {/* Masonry grid */}
        <div className="mt-8 columns-1 gap-3 sm:columns-2 lg:columns-3">
          {visible.map((p, i) => (
            <FadeIn key={p.id} delay={Math.min(i * 0.05, 0.3)}>
              <div
                className={`group relative mb-3 block w-full break-inside-avoid overflow-hidden bg-white ${p.ratio}`}
              >
                {/* Image shrinks on hover to make room for the caption */}
                <div className="absolute inset-x-0 top-0 bottom-0 overflow-hidden transition-all duration-500 group-hover:bottom-[88px] [@media(hover:none)]:bottom-[88px]">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Caption slides up */}
                <div className="absolute inset-x-0 bottom-0 flex h-[88px] translate-y-full flex-col items-center justify-center bg-white px-4 text-center transition-transform duration-500 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
                  <h3 className="font-heading flex items-center gap-2 text-xl font-semibold tracking-wide text-[#2B2420] sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="font-body mt-1 text-[11px] font-medium uppercase tracking-[0.15em] text-[#5C524A]">
                    {p.category}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
