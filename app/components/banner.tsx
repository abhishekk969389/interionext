"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPlay } from "react-icons/fa6";
import { HiX } from "react-icons/hi";

const slides = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1920&q=80",
];

// Interior design home tour (YouTube video id) - isko apni video ke id se replace kar sakte ho
const VIDEO_ID = "eWzxY9VDoxg";

const SLIDE_MS = 5000;
const TRANSITION_MS = 1000;

export default function Banner() {
  // Last me first slide ka clone, taki loop smooth lage (jump na dikhe)
  const track = [...slides, slides[0]];
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [videoOpen, setVideoOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto slide
  useEffect(() => {
    if (videoOpen) return;
    timer.current = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, SLIDE_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [videoOpen]);

  // Clone slide pe pahunchne ke baad bina animation ke pehli slide pe reset
  useEffect(() => {
    if (index !== slides.length) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, TRANSITION_MS);
    return () => clearTimeout(t);
  }, [index]);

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

  return (
    <section className="relative h-[560px] w-full overflow-hidden bg-neutral-900 sm:h-[640px] lg:h-[100vh] lg:max-h-[760px] lg:min-h-[620px]">
      {/* Sliding images */}
      <div
        className={`flex h-full ${animate ? "transition-transform ease-in-out" : ""}`}
        style={{
          transform: `translateX(-${index * 100}%)`,
          transitionDuration: `${TRANSITION_MS}ms`,
        }}
      >
        {track.map((src, i) => (
          <div key={i} className="relative h-full w-full shrink-0">
            <Image
              src={src}
              alt="Interior design project"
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
          <h1 className="font-heading text-4xl font-semibold uppercase leading-[1.15] tracking-wide text-white sm:text-5xl lg:text-6xl xl:text-[68px]">
            Innovative Ideas
            <br />
            Stylish Designs
          </h1>

          <Link
            href="#projects"
            className="mt-10 inline-block border border-white px-10 py-4 font-body text-[13px] font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-black"
          >
            View Project
          </Link>
        </div>
      </div>

      {/* Play button */}
      <button
        type="button"
        aria-label="Play video"
        onClick={() => setVideoOpen(true)}
        className="absolute bottom-16 right-6 z-20 flex h-[70px] w-[70px] items-center justify-center rounded-full bg-black text-white shadow-[0_0_0_8px_rgba(255,255,255,0.3)] transition-transform hover:scale-110 sm:h-20 sm:w-20 md:bottom-auto md:right-auto md:left-[73%] md:top-[52%] md:-translate-x-1/2 md:-translate-y-1/2 md:hover:scale-110"
      >
        <FaPlay className="ml-1 text-2xl" />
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
            <HiX />
          </button>

          <div
            className="aspect-video w-full max-w-4xl overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title="Interior design video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}