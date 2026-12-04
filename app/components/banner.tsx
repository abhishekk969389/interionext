"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/index";
import type { InterioNestBannerData } from "@/data/index";
import { motion } from "framer-motion";
import { getIcon } from "./ui/icons";
import { FadeIn } from "./ui/motion";

export default function Banner() {
  const data: InterioNestBannerData = site.banner;
  const slides = data?.slides ?? [];
  const slideMs = data?.slideIntervalMs ?? 5000;
  const transitionMs = data?.transitionMs ?? 1000;

  // Last me first slide ka clone, taki loop smooth lage (jump na dikhe)
  const track = slides.length > 0 ? [...slides, slides[0]] : [];
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [videoOpen, setVideoOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto slide
  useEffect(() => {
    if (videoOpen || slides.length === 0) return;
    timer.current = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, slideMs);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [videoOpen, slides.length, slideMs]);

  // Clone slide pe pahunchne ke baad bina animation ke pehli slide pe reset
  useEffect(() => {
    if (index !== slides.length || slides.length === 0) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, transitionMs);
    return () => clearTimeout(t);
  }, [index, slides.length, transitionMs]);

  // Modal: Esc se close + body scroll lock
  useEffect(() => {
    if (!videoOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVideoOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [videoOpen]);

  if (!data) return null;

  const PlayIcon = getIcon("FaPlay");
  const CloseIcon = getIcon("HiX");

  return (
    <section className="relative h-[560px] w-full overflow-hidden bg-neutral-900 sm:h-[640px] lg:h-[100vh] lg:max-h-[760px] lg:min-h-[620px]">
      {/* Sliding images */}
      <div
        className={`flex h-full ${animate ? "transition-transform ease-in-out" : ""}`}
        style={{
          transform: `translateX(-${index * 100}%)`,
          transitionDuration: `${transitionMs}ms`,
        }}
      >
        {track.map((slide, i) => (
          <div key={i} className="relative h-full w-full shrink-0">
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center">
        <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
          <FadeIn immediate delay={0.1}>
            <h1 className="font-heading text-4xl font-semibold uppercase leading-[1.15] tracking-wide text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
              {data.titleLines.map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h1>
          </FadeIn>

          <FadeIn immediate delay={0.25}>
            <Link
              href={data.ctaHref}
              className="mt-10 inline-block border border-white px-10 py-4 font-body text-[13px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-black"
            >
              {data.ctaLabel}
            </Link>
          </FadeIn>
        </div>
      </div>

      {/* Play button */}
      <button
        type="button"
        aria-label={data.playLabel}
        onClick={() => setVideoOpen(true)}
        className="absolute bottom-16 right-6 z-20 flex h-[70px] w-[70px] cursor-pointer items-center justify-center rounded-full bg-black text-white shadow-[0_0_0_8px_rgba(255,255,255,0.3)] transition-transform hover:scale-110 sm:h-20 sm:w-20 md:bottom-auto md:right-auto md:left-[73%] md:top-[52%] md:-translate-x-1/2 md:-translate-y-1/2 md:hover:scale-110"
      >
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0.15, 0.55] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 rounded-full border-4 border-white/60"
        />
        <PlayIcon className="relative z-10 ml-1 text-2xl" />
      </button>

      {/* Video modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setVideoOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close video"
            onClick={() => setVideoOpen(false)}
            className="absolute right-4 top-4 text-4xl text-white sm:right-8 sm:top-8"
          >
            <CloseIcon />
          </button>

          <div
            className="aspect-video w-full max-w-4xl overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${data.videoId}?autoplay=1&rel=0`}
              title={data.videoTitle}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
