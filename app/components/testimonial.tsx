"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/data/index";
import type { InterioNestTestimonialData } from "@/data/index";
import { getIcon } from "./ui/icons";
import { FadeIn } from "./ui/motion";

export default function Testimonials() {
  const data: InterioNestTestimonialData = site.testimonial;
  const [active, setActive] = useState(0);

  if (!data) return null;

  const total = data.items.length;
  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  const PrevIcon = getIcon("LuArrowLeft");
  const NextIcon = getIcon("LuArrowRight");
  const QuoteIcon = getIcon("LuQuote");

  return (
    <section id="testimonials" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-14 xl:gap-20">
          {/* Left content */}
          <div className="flex flex-col">
            <FadeIn className="flex items-center gap-4">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-[#B98A4A]">
                {data.eyebrow}
              </span>
              <span className="h-px w-16 bg-[#B98A4A]" />
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-heading mt-5 text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-[#2B2420] sm:text-4xl xl:text-5xl">
                {data.title}
              </h2>
            </FadeIn>

            {/* Quote + person (stacked, crossfade) */}
            <div className="mt-6 grid sm:mt-8">
              {data.items.map((t, i) => (
                <div
                  key={t.id}
                  aria-hidden={active !== i}
                  className={`col-start-1 row-start-1 flex flex-col justify-between gap-10 transition-opacity duration-700 ${
                    active === i ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <blockquote className="font-heading max-w-[620px] text-xl leading-relaxed text-[#2B2420] sm:text-2xl">
                    “{t.quote}”
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full sm:h-[72px] sm:w-[72px]">
                      <Image
                        src={t.avatar.src}
                        alt={t.avatar.alt}
                        fill
                        sizes="72px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-heading text-xl font-semibold text-[#2B2420] sm:text-2xl">
                        {t.name}
                      </p>
                      <p className="font-body mt-0.5 text-sm text-[#5C524A]">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between gap-6 lg:mt-auto lg:pt-10">
              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
                {data.items.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => setActive(i)}
                    className={`h-1 transition-all duration-500 ${
                      active === i ? "w-10 bg-[#2B2420]" : "w-5 bg-[#2B2420]/20 hover:bg-[#B98A4A]"
                    }`}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label={data.prevLabel}
                  onClick={prev}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2B2420]/25 text-xl text-[#2B2420] transition-colors hover:border-[#B98A4A] hover:bg-[#B98A4A] hover:text-white sm:h-14 sm:w-14"
                >
                  <PrevIcon />
                </button>
                <button
                  type="button"
                  aria-label={data.nextLabel}
                  onClick={next}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-[#2B2420]/25 text-xl text-[#2B2420] transition-colors hover:border-[#B98A4A] hover:bg-[#B98A4A] hover:text-white sm:h-14 sm:w-14"
                >
                  <NextIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE9E0] lg:aspect-auto lg:min-h-[440px]">
            {data.items.map((t, i) => (
              <Image
                key={t.id}
                src={t.image.src}
                alt={t.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`object-cover transition-opacity duration-1000 ${
                  active === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}

            <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-xl text-[#B98A4A] shadow-md">
              <QuoteIcon />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
