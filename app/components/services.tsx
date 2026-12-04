"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PiHouseLine,
  PiBuildings,
  PiCookingPot,
  PiPencilRuler,
  PiPaintRoller,
  PiArmchair,
  PiStorefront,
  PiBed,
} from "react-icons/pi";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const services = [
  {
    icon: PiHouseLine,
    title: "Residential Interior Design",
    text: "Your home should reflect your personality, lifestyle and everyday needs. Our residential interior design services focus on creating comfortable, organised and visually appealing living spaces...",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PiBuildings,
    title: "Commercial Interior Design",
    text: "A well-designed commercial space can improve functionality, create a positive impression and support your business activities. InterioNest provides commercial interior design solutions...",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PiCookingPot,
    title: "Modular Kitchen & Wardrobes",
    text: "Kitchens and storage work hardest in a home. We design modular kitchens and wardrobes that are practical to use, easy to maintain and finished with durable, good-looking materials...",
    image:
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PiPencilRuler,
    title: "Architecture & Planning",
    text: "Good interiors begin with good planning. From layout changes to complete building plans, our architecture services shape spaces that are functional, well lit and built to last...",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PiPaintRoller,
    title: "Home Renovation",
    text: "Tired of a space that no longer fits you? We refresh and remodel existing homes with new layouts, finishes and lighting, while keeping the work clean, on time and on budget...",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PiArmchair,
    title: "Luxury Villa Interiors",
    text: "Large homes deserve a single, connected design story. We plan every room, material and detail of villas so the whole house feels refined, warm and effortlessly cohesive...",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PiStorefront,
    title: "Retail & Showroom Design",
    text: "Your store is your brand in three dimensions. We design retail spaces and showrooms that guide customers naturally, show your products well and are simple to maintain...",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: PiBed,
    title: "Bedroom & Living Spaces",
    text: "The rooms you use every day should feel calm and complete. We design bedrooms and living areas with the right storage, soft lighting and furniture that suits your routine...",
    image:
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Services() {
  const trackRef = useRef(null);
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

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const gap = 12; // gap-3
    const step = el.firstElementChild.getBoundingClientRect().width + gap;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const arrowClass =
    "absolute top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-[#2B2420] text-2xl text-white shadow-lg transition-all duration-300 hover:bg-[#B98A4A] disabled:pointer-events-none disabled:opacity-0 sm:h-12 sm:w-12";

  return (
    <section id="services" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Heading */}
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <h2 className="font-heading text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-[#2B2420] sm:text-4xl xl:text-5xl">
            Our interior
            <br className="hidden sm:block" /> design services
          </h2>
          <p className="font-body max-w-[560px] text-[15px] leading-relaxed text-[#5C524A] sm:text-base md:text-[18px]">
            From a single room to a complete building, we plan, design and deliver spaces that
            work as well as they look.
          </p>
        </div>

        {/* Slider */}
        <div className="relative mt-10 sm:mt-12">
          <button
            type="button"
            aria-label="Previous services"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            className={`${arrowClass} left-2 sm:left-0 sm:-translate-x-1/2`}
          >
            <LuChevronLeft />
          </button>

          <button
            type="button"
            aria-label="Next services"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            className={`${arrowClass} right-2 sm:right-0 sm:translate-x-1/2`}
          >
            <LuChevronRight />
          </button>

          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {services.map(({ icon: Icon, title, text, image }) => (
              <article
                key={title}
                className="group relative flex shrink-0 basis-full snap-start flex-col overflow-hidden border border-[#2B2420]/10 bg-white p-7 sm:basis-[calc((100%-12px)/2)] sm:p-8 lg:basis-[calc((100%-36px)/4)] lg:p-5 xl:min-h-[340px] xl:p-8"
              >
                {/* Hover background image + dark overlay */}
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                />
                <div className="absolute inset-0 bg-black/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />

                {/* Content */}
                <div className="relative z-10 flex h-full flex-1 flex-col">
                  <Icon className="text-5xl text-[#B7B99A] lg:text-4xl xl:text-5xl transition-colors duration-500 group-hover:text-white group-focus-within:text-white" />

                  <h3 className="font-heading mt-8 text-2xl font-semibold leading-tight text-[#2B2420] transition-colors duration-500 group-hover:text-white group-focus-within:text-white sm:text-[26px] lg:mt-6 lg:text-xl xl:mt-8 xl:text-[26px]">
                    {title}
                  </h3>

                  <p className="font-body mt-4 text-sm leading-relaxed text-[#5C524A] lg:text-[13px] xl:text-sm transition-colors duration-500 group-hover:text-white group-focus-within:text-white">
                    {text}
                  </p>

                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}