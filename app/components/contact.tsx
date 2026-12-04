"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LuPhone, LuMail, LuMapPin, LuSend, LuCircleCheck } from "react-icons/lu";

const contactInfo = [
  { icon: LuPhone, text: "+91 98765 43210, +91 98765 01234" },
  { icon: LuMail, text: "hello@interionest.com" },
  {
    icon: LuMapPin,
    text: "101, Design Square, Near City Mall, Your City - 000000, India.",
  },
];

const inputClass =
  "font-body w-full border border-[#2B2420]/40 bg-white px-3 py-2.5 text-sm text-[#2B2420] outline-none transition-colors placeholder:text-[#2B2420]/45 focus:border-[#B98A4A]";

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="font-body mb-1.5 block text-sm text-[#2B2420]">
        {label} <span className="text-red-600">*</span>
      </span>
      {children}
    </label>
  );
}

export default function Contact() {
  const formRef = useRef(null);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: yahan apni API / email service call lagao
    // const data = Object.fromEntries(new FormData(e.currentTarget));
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section
      id="contact"
      className="relative mt-10 overflow-hidden bg-[#2B2420] py-10 sm:mt-12 sm:py-12 md:py-14 md:mt-14 lg:mt-16 lg:py-16"
    >
      {/* Background image + overlay */}
      <Image
        src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1920&q=80"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#2B2420]/90" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left content */}
          <div>
            <h2 className="font-heading text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-white sm:text-4xl xl:text-5xl">
              Ready to transform your space into something special?
            </h2>

            <div className="font-body mt-5 max-w-[560px] space-y-4 text-[15px] leading-relaxed text-white/85 sm:mt-6 sm:text-base">
              <p>
                Your dream home or ideal business space starts with the right design approach.
                Whether you are planning a new residential interior, renovating your existing
                property or designing a commercial space, InterioNest is here to help you take
                the next step.
              </p>
              <p>
                With over 12 years of experience and 350+ completed projects, our team focuses
                on understanding your vision and creating interiors that bring together
                functionality, comfort and aesthetics.
              </p>
            </div>

            <ul className="mt-8 space-y-4 sm:mt-10">
              {contactInfo.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#D4A96A] text-lg text-[#D4A96A]">
                    <Icon />
                  </span>
                  <span className="font-body pt-1.5 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form - right se smooth slide-in */}
          <div
            ref={formRef}
            className={`bg-white p-6 shadow-2xl transition-all duration-1000 ease-out sm:p-10 motion-reduce:translate-x-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
              shown ? "translate-x-0 opacity-100" : "translate-x-24 opacity-0 sm:translate-x-40"
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input type="text" name="name" required placeholder="Name" className={inputClass} />
                </Field>
                <Field label="Email">
                  <input type="email" name="email" required placeholder="Email" className={inputClass} />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Phone">
                  <input type="tel" name="phone" required placeholder="Phone" className={inputClass} />
                </Field>
                <Field label="Subject">
                  <input type="text" name="subject" required placeholder="Subject" className={inputClass} />
                </Field>
              </div>

              <Field label="Message">
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Message"
                  className={`${inputClass} resize-none`}
                />
              </Field>

              <button
                type="submit"
                className="font-body group flex w-full items-center justify-center gap-3 bg-[#B98A4A] px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#2B2420]"
              >
                Send
                <LuSend className="text-base transition-transform group-hover:translate-x-1" />
              </button>

              <p
                role="status"
                className={`font-body flex items-center gap-2 text-sm text-green-700 transition-opacity ${
                  sent ? "opacity-100" : "opacity-0"
                }`}
              >
                <LuCircleCheck className="text-lg" />
                Thank you! We will get back to you shortly.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}