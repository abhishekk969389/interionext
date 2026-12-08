"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site } from "@/data/index";
import type { InterioNestServicesData } from "@/data/index";
import { getIcon } from "./ui/icons";
import { FadeIn } from "./ui/motion";

export default function Services() {
  const data: InterioNestServicesData = site.services;
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateButtons();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, [updateButtons]);

  if (!data) return null;

  const PrevIcon = getIcon("LuChevronLeft");
  const NextIcon = getIcon("LuChevronRight");

  const scrollByCard = (direction: number) => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const gap = 12; // gap-3
    const step = el.firstElementChild.getBoundingClientRect().width + gap;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const arrowClass =
    "hidden lg:flex absolute top-1/2 z-20 h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#2B2420] text-2xl text-white shadow-lg transition-all duration-300 hover:bg-[#B98A4A] disabled:pointer-events-none disabled:opacity-0 sm:h-12 sm:w-12";

  return (
    <section id="services" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Heading */}
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <FadeIn>
            <div className="mb-4 flex items-center gap-4">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-[#B98A4A] lg:text-sm">
                {data.eyebrow}
              </span>
              <span className="h-px w-16 bg-[#B98A4A]" />
            </div>
            <h2 className="font-heading text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-[#2B2420] sm:text-4xl xl:text-5xl">
              {data.titleLines.map((line, i) => (
                <span key={i}>
                  {i > 0 && <br className="hidden sm:block" />}
                  {i > 0 ? ` ${line}` : line}
                </span>
              ))}
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="font-body max-w-[560px] text-[15px] leading-relaxed text-[#5C524A] sm:text-base md:text-[18px]">
              {data.description}
            </p>
          </FadeIn>
        </div>

        {/* Slider */}
        <div className="relative mt-10 sm:mt-12">
          <button
            type="button"
            aria-label={data.prevLabel}
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            className={`${arrowClass} left-2 sm:left-0 sm:-translate-x-1/2`}
          >
            <PrevIcon />
          </button>

          <button
            type="button"
            aria-label={data.nextLabel}
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            className={`${arrowClass} right-2 sm:right-0 sm:translate-x-1/2`}
          >
            <NextIcon />
          </button>

          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {data.services.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <article
                  key={service.id}
                  className="group relative flex shrink-0 basis-full snap-start flex-col overflow-hidden border border-[#2B2420]/10 bg-white p-7 sm:basis-[calc((100%-12px)/2)] sm:p-8 lg:basis-[calc((100%-36px)/4)] lg:p-5 xl:min-h-[340px] xl:p-8"
                >
                  {/* Hover background image + dark overlay */}
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />

                  {/* Content */}
                  <div className="relative z-10 flex h-full flex-1 flex-col">
                    <Icon className="text-5xl text-[#B7B99A] lg:text-4xl xl:text-5xl transition-colors duration-500 group-hover:text-white group-focus-within:text-white" />

                    <h3 className="font-heading mt-8 text-2xl font-semibold leading-tight text-[#2B2420] transition-colors duration-500 group-hover:text-white group-focus-within:text-white sm:text-[26px] lg:mt-6 lg:text-xl xl:mt-8 xl:text-[26px]">
                      {service.title}
                    </h3>

                    <p className="font-body mt-4 text-sm leading-relaxed text-[#5C524A] lg:text-[16px]  transition-colors duration-500 group-hover:text-white group-focus-within:text-white">
                      {service.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
