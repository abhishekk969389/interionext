"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/index";
import type { InterioNestFooterData } from "@/data/index";
import { getIcon } from "./ui/icons";

export default function Footer() {
  const data: InterioNestFooterData = site.footer;
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  if (!data) return null;

  const MapPinIcon = getIcon("LuMapPin");
  const MailIcon = getIcon("LuMail");
  const PhoneIcon = getIcon("LuPhoneCall");

  return (
    <footer className="bg-[#F3ECE2] text-[#2B2420]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        <div className="grid gap-10 py-12 sm:py-14 lg:grid-cols-[1.15fr_1fr_0.9fr] lg:gap-0 lg:py-16">
          {/* Brand */}
          <div className="lg:pr-10 xl:pr-14">
            <Link
              href="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="relative block h-18 w-[200px] sm:h-20 sm:w-[230px] md:h-22 lg:h-22 xl:h-24"
            >
              <Image
                src={data.logo.src}
                alt={data.logo.alt}
                fill
                sizes="230px"
                className="object-contain object-left"
              />
            </Link>

            <p className="font-heading mt-8 text-3xl font-semibold leading-[1.2] tracking-wide sm:text-4xl">
              {data.taglineLine1}
              <br />
              <span className="text-[#B98A4A]">{data.taglineHighlight}</span>
            </p>
          </div>

          {/* Address + socials */}
          <div className="border-t border-[#2B2420]/15 pt-10 lg:border-l lg:border-t-0 lg:px-10 lg:pt-0 xl:px-14">
            <div className="flex items-center gap-3">
              <MapPinIcon className="text-2xl text-[#B98A4A]" />
              <h3 className="font-heading text-xl font-semibold sm:text-2xl">
                {data.addressLabel}
              </h3>
            </div>
            <p className="font-body mt-3 max-w-[300px] text-[15px] leading-relaxed text-[#5C524A] sm:text-base lg:pl-9">
              {data.addressLines.map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </p>

            <div className="mt-8 flex gap-3 lg:pl-0">
              {data.socials.map((social) => {
                const Icon = getIcon(social.icon);
                return (
                  <Link
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B2420]/60 text-base text-[#2B2420] transition-colors hover:border-[#B98A4A] hover:bg-[#B98A4A] hover:text-white"
                  >
                    <Icon />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Email + phone */}
          <div className="space-y-8 border-t border-[#2B2420]/15 pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-14">
            <div>
              <div className="flex items-center gap-3">
                <MailIcon className="text-2xl text-[#B98A4A]" />
                <h3 className="font-heading text-xl font-semibold sm:text-2xl">
                  {data.emailLabel}
                </h3>
              </div>
              <Link
                href={data.emailHref}
                className="font-body mt-2 block break-all text-[15px] text-[#5C524A] transition-colors hover:text-[#B98A4A] sm:text-base lg:pl-9"
              >
                {data.email}
              </Link>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <PhoneIcon className="text-2xl text-[#B98A4A]" />
                <h3 className="font-heading text-xl font-semibold sm:text-2xl">
                  {data.phoneLabel}
                </h3>
              </div>
              <Link
                href={data.phoneHref}
                className="font-body mt-2 block text-[15px] text-[#5C524A] transition-colors hover:text-[#B98A4A] sm:text-base lg:pl-9"
              >
                {data.phone}
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2B2420]/15 py-6 text-center">
          <p className="font-body text-sm md:text-base text-[#5C524A]">
            © {year}{" "}
            {data.copyrightBrand && (
              <span className="font-semibold text-[#B98A4A]">{data.copyrightBrand} </span>
            )}
            {data.copyrightSuffix}{" "}
            <Link
              href={data.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#B98A4A] transition-colors hover:underline"
            >
              {data.poweredByName}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
