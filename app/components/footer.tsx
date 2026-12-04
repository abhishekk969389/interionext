import Image from "next/image";
import Link from "next/link";
import { LuMapPin, LuMail, LuPhoneCall } from "react-icons/lu";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa6";

const socials = [
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaYoutube, label: "YouTube", href: "#" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#F3ECE2] text-[#2B2420]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        <div className="grid gap-10 py-12 sm:py-14 lg:grid-cols-[1.15fr_1fr_0.9fr] lg:gap-0 lg:py-16">
          {/* Brand */}
          <div className="lg:pr-10 xl:pr-14">
            <Link href="/" className="relative block h-14 w-[200px] sm:h-16 md:h-20 lg:h-24 sm:w-[230px]">
              <Image
                src="/logo.png"
                alt="InterioNest"
                fill
                sizes="240px"
                className="object-contain object-left"
              />
            </Link>

            <p className="font-heading mt-8 text-3xl font-semibold leading-[1.2] tracking-wide sm:text-4xl">
              We’ll turn your house
              <br />
              <span className="text-[#B98A4A]">into a home you love</span>
            </p>
          </div>

          {/* Address + socials */}
          <div className="border-t border-[#2B2420]/15 pt-10 lg:border-l lg:border-t-0 lg:px-10 lg:pt-0 xl:px-14">
            <div className="flex items-center gap-3">
              <LuMapPin className="text-2xl text-[#B98A4A]" />
              <h3 className="font-heading text-xl font-semibold sm:text-2xl">Address</h3>
            </div>
            <p className="font-body mt-3 max-w-[300px] text-[15px] leading-relaxed text-[#5C524A] sm:text-base lg:pl-9">
              101, Design Square,
              <br />
              Near City Mall, Your City,
              <br />
              State – 000000
            </p>

            <div className="mt-8 flex gap-3 lg:pl-0">
              {socials.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B2420]/60 text-base text-[#2B2420] transition-colors hover:border-[#B98A4A] hover:bg-[#B98A4A] hover:text-white"
                >
                  <Icon />
                </Link>
              ))}
            </div>
          </div>

          {/* Email + phone */}
          <div className="space-y-8 border-t border-[#2B2420]/15 pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-14">
            <div>
              <div className="flex items-center gap-3">
                <LuMail className="text-2xl text-[#B98A4A]" />
                <h3 className="font-heading text-xl font-semibold sm:text-2xl">Email Us</h3>
              </div>
              <Link
                href="mailto:hello@interionest.com"
                className="font-body mt-2 block break-all text-[15px] text-[#5C524A] transition-colors hover:text-[#B98A4A] sm:text-base lg:pl-9"
              >
                hello@interionest.com
              </Link>
            </div>

            <div>
              <div className="flex items-center gap-3">
                <LuPhoneCall className="text-2xl text-[#B98A4A]" />
                <h3 className="font-heading text-xl font-semibold sm:text-2xl">Call Us</h3>
              </div>
              <Link
                href="tel:+919876543210"
                className="font-body mt-2 block text-[15px] text-[#5C524A] transition-colors hover:text-[#B98A4A] sm:text-base lg:pl-9"
              >
                +91 98765 43210
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#2B2420]/15 py-6 text-center">
          <p className="font-body text-sm text-[#5C524A]">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-[#B98A4A]">InterioNest</span> Interior &
            Architecture. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}