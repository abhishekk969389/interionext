import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/index";
import type { InterioNestTeamData } from "@/data/index";
import { getIcon } from "./ui/icons";
import { FadeIn } from "./ui/motion";

export default function Team() {
  const data: InterioNestTeamData = site.team;
  if (!data) return null;

  return (
    <section id="team" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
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
            <p className="font-body max-w-[560px] max-w-[560px] text-[15px] leading-relaxed text-[#5C524A] sm:text-base md:text-[18px]">
              {data.description}
            </p>
          </FadeIn>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-x-3 gap-y-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {data.members.map((member, i) => (
            <FadeIn key={member.id} delay={i * 0.08}>
              <article className="group">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE9E0]">
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />

                  {/* Social icons slide up on hover */}
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 xl:pb-5 transition-transform duration-500 group-hover:translate-y-0 [@media(hover:none)]:translate-y-0">
                    {member.socials.map((social) => {
                      const Icon = getIcon(social.icon);
                      return (
                        <Link
                          key={social.id}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on ${social.label}`}
                          className="flex h-9 w-9 items-center justify-center bg-white text-sm xl:h-10 xl:w-10 xl:text-base text-[#2B2420] transition-colors hover:bg-[#B98A4A] hover:text-white"
                        >
                          <Icon />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 xl:pt-5">
                  <h3 className="font-heading text-xl font-semibold text-[#2B2420] sm:text-2xl lg:text-xl xl:text-2xl">
                    {member.name}
                  </h3>
                  <p className="font-body mt-1 text-sm md:text-sm lg:text-base font-medium text-[#B98A4A]">{member.role}</p>
                  <p className="font-body mt-3 text-sm leading-relaxed text-[#5C524A] md:text-sm lg:text-[14px]">
                    {member.bio}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
