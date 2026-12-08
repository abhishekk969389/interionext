import Image from "next/image";
import { site } from "@/data/index";
import type { InterioNestAboutData } from "@/data/index";
import { getIcon } from "./ui/icons";
import { CountUp, FadeIn } from "./ui/motion";

export default function About() {
  const data: InterioNestAboutData = site.about;
  if (!data) return null;

  return (
    <section id="about" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* lg+: dono columns same height (items-stretch), left image right content ke saath top/bottom align */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-14 xl:gap-20">
          {/* Images */}
          <FadeIn className="relative mx-auto w-full max-w-[560px] pb-12 pr-8 sm:max-w-[620px] sm:pb-16 sm:pr-16 lg:mx-0 lg:min-h-[560px] lg:max-w-none">
            {/* Main image: mobile/tablet pe aspect ratio, lg+ pe poori column height */}
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/5] lg:absolute lg:bottom-16 lg:left-0 lg:right-16 lg:top-0 lg:aspect-auto lg:w-auto">
              <Image
                src={data.images.main.src}
                alt={data.images.main.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            {/* Small overlapping image */}
            <div className="absolute bottom-0 right-0 aspect-square w-[50%] overflow-hidden border-[6px] border-white sm:border-[10px] lg:w-[44%] xl:w-[46%]">
              <Image
                src={data.images.small.src}
                alt={data.images.small.alt}
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Badge */}
            <div className="absolute left-3 top-6 bg-[#2B2420] px-4 py-4 text-white sm:left-0 sm:top-8 sm:px-6 sm:py-5 lg:-left-4">
              <p className="font-heading text-3xl font-semibold leading-none text-[#D4A96A] sm:text-4xl">
                <CountUp value={data.badge.value} />
              </p>
              <p className="font-body mt-2 text-[11px] font-medium uppercase tracking-[0.12em] sm:text-xs">
                {data.badge.labelLines.map((line, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </FadeIn>

          {/* Content */}
          <div className="flex flex-col justify-between">
            <div>
              <FadeIn className="mb-4 flex items-center gap-4">
                <span className="font-body text-xs font-medium uppercase tracking-[0.2em] text-[#B98A4A] lg:text-sm">
                  {data.eyebrow}
                </span>
                <span className="h-px w-16 bg-[#B98A4A]" />
              </FadeIn>
              <FadeIn>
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
                <p className="font-body mt-5 max-w-[560px]  text-[15px] leading-relaxed text-[#5C524A] sm:text-base md:text-[18px]">
                  {data.description}
                </p>
              </FadeIn>

              <ul className="mt-8 grid gap-x-8 gap-y-6 sm:mt-10 sm:grid-cols-2 sm:gap-y-8">
                {data.features.map((feature, i) => {
                  const Icon = getIcon(feature.icon);
                  return (
                    <li key={feature.id} className="group">
                      <FadeIn delay={0.12 + i * 0.08} className="flex gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4A96A] text-xl text-[#B98A4A] transition-colors duration-300 group-hover:border-[#B98A4A] group-hover:bg-[#B98A4A] group-hover:text-white sm:h-12 sm:w-12 sm:text-2xl">
                          <Icon />
                        </span>
                        <div>
                          <h3 className="font-heading text-xl font-semibold text-[#2B2420] transition-colors duration-300 group-hover:text-[#B98A4A]">
                            {feature.title}
                          </h3>
                          <p className="font-body mt-1 text-sm leading-relaxed text-[#5C524A]">
                            {feature.text}
                          </p>
                        </div>
                      </FadeIn>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom row: lg+ pe neeche align hota hai, left ki small image ke saath */}
            <div className="mt-10 flex flex-col gap-8 border-t border-[#2B2420]/15 pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:mt-10 xl:flex-nowrap">
              <dl className="flex gap-6 sm:gap-10 xl:gap-12">
                {data.stats.map((s, i) => (
                  <FadeIn key={s.id} delay={0.1 + i * 0.08}>
                    <div>
                      <dt className="font-heading text-3xl font-semibold text-[#2B2420] sm:text-4xl">
                        <CountUp value={s.value} />
                      </dt>
                      <dd className="font-body mt-1 text-sm md:text-[15px] text-[#5C524A]">{s.label}</dd>
                    </div>
                  </FadeIn>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
