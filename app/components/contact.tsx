"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Image from "next/image";
import { site } from "@/data/index";
import type { InterioNestContactData } from "@/data/index";
import { getIcon } from "./ui/icons";
import { FadeIn } from "./ui/motion";

const inputClass =
  "font-body w-full border border-[#2B2420]/40 bg-white px-3 py-2.5 text-sm text-[#2B2420] outline-none transition-colors placeholder:text-[#2B2420]/45 focus:border-[#B98A4A]";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="font-body mb-1.5 block text-sm text-[#2B2420]">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      {children}
    </label>
  );
}

export default function Contact() {
  const data: InterioNestContactData = site.contact;
  const formRef = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  const [sent, setSent] = useState(false);

  // Section view me aate hi form right side se slide hoke aata hai
  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!data) return null;

  const SendIcon = getIcon("LuSend");
  const CheckIcon = getIcon("LuCircleCheck");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 5000);
  };

  const row1Fields = data.fields.slice(0, 2);
  const row2Fields = data.fields.slice(2, 4);
  const fullWidthFields = data.fields.slice(4);

  return (
    <section
      id="contact"
      className="relative mt-10 overflow-hidden bg-[#2B2420] py-10 sm:mt-12 sm:py-12 md:py-14 md:mt-14 lg:mt-16 lg:py-16"
    >
      {/* Background image + overlay */}
      <Image
        src={data.bgImage.src}
        alt={data.bgImage.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#2B2420]/90" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left content */}
          <div>
            <FadeIn className="mb-4 flex items-center gap-4">
              <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-[#D4A96A] lg:text-sm">
                {data.eyebrow}
              </span>
              <span className="h-px w-16 bg-[#D4A96A]" />
            </FadeIn>
            <FadeIn>
              <h2 className="font-heading text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-white sm:text-4xl xl:text-5xl">
                {data.title}
              </h2>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="font-body mt-5 max-w-[560px] space-y-4 text-[15px] leading-relaxed text-white/85 sm:mt-6 sm:text-base">
                {data.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </FadeIn>

            <ul className="mt-8 space-y-4 sm:mt-10">
              {data.contactInfo.map((item, i) => {
                const Icon = getIcon(item.icon);
                return (
                  <li key={item.id} className="group">
                    <FadeIn delay={0.15 + i * 0.08} className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#D4A96A] text-lg text-[#D4A96A] transition-colors duration-300 group-hover:bg-[#D4A96A] group-hover:text-[#2B2420]">
                        <Icon />
                      </span>
                      <span className="font-body pt-1.5 text-sm leading-relaxed text-white/90 transition-colors duration-300 group-hover:text-white sm:text-[15px]">
                        {item.id === "email" ? (
                          <a
                            href={`mailto:${item.text.trim()}`}
                            className="transition-colors hover:text-[#D4A96A]"
                          >
                            {item.text}
                          </a>
                        ) : item.id === "phone" ? (
                          item.text.split(",").map((num, idx) => (
                            <span key={idx}>
                              {idx > 0 && ", "}
                              <a
                                href={`tel:${num.trim().replace(/[^+\d]/g, "")}`}
                                className="transition-colors hover:text-[#D4A96A]"
                              >
                                {num.trim()}
                              </a>
                            </span>
                          ))
                        ) : (
                          item.text
                        )}
                      </span>
                    </FadeIn>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Form - right se smooth slide-in */}
          <div
            ref={formRef}
            className={`bg-white p-6 shadow-2xl transition-all duration-1000 ease-out sm:p-10 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${shown ? "translate-x-0 opacity-100" : "translate-x-24 opacity-0 sm:translate-x-40"
              }`}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                {row1Fields.map((field) => (
                  <Field key={field.id} label={field.label} required={field.required}>
                    <input
                      type={field.type}
                      name={field.name}
                      required={field.required}
                      placeholder={field.placeholder}
                      className={inputClass}
                    />
                  </Field>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {row2Fields.map((field) => (
                  <Field key={field.id} label={field.label} required={field.required}>
                    <input
                      type={field.type}
                      name={field.name}
                      required={field.required}
                      placeholder={field.placeholder}
                      className={inputClass}
                    />
                  </Field>
                ))}
              </div>

              {fullWidthFields.map((field) => (
                <Field key={field.id} label={field.label} required={field.required}>
                  {field.type === "textarea" ? (
                    <textarea
                      name={field.name}
                      required={field.required}
                      rows={5}
                      placeholder={field.placeholder}
                      className={`${inputClass} resize-none`}
                    />
                  ) : (
                    <input
                      type={field.type}
                      name={field.name}
                      required={field.required}
                      placeholder={field.placeholder}
                      className={inputClass}
                    />
                  )}
                </Field>
              ))}

              <button
                type="submit"
                className="font-body group flex w-full items-center justify-center gap-3 bg-[#B98A4A] px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#2B2420]"
              >
                {data.buttonLabel}
                <SendIcon className="text-base transition-transform group-hover:translate-x-1" />
              </button>

              <p
                role="status"
                className={`font-body flex items-center gap-2 text-sm text-green-700 transition-opacity ${sent ? "opacity-100" : "opacity-0"
                  }`}
              >
                <CheckIcon className="text-lg" />
                {data.successMessage}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
