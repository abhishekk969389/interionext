import Image from "next/image";
import Link from "next/link";
import { LuRuler, LuSofa, LuHammer, LuHeartHandshake, LuArrowRight } from "react-icons/lu";

const features = [
  {
    icon: LuRuler,
    title: "Space Planning",
    text: "Smart layouts that make every square foot work for how you live.",
  },
  {
    icon: LuSofa,
    title: "Custom Interiors",
    text: "Furniture, lighting and finishes chosen to match your taste and budget.",
  },
  {
    icon: LuHammer,
    title: "Turnkey Execution",
    text: "Our own team handles civil, carpentry and décor, start to finish.",
  },
  {
    icon: LuHeartHandshake,
    title: "Transparent Process",
    text: "Clear timelines, fixed quotes and regular updates at every stage.",
  },
];

const stats = [
  { value: "12+", label: "Years of experience" },
  { value: "350+", label: "Homes completed" },
  { value: "98%", label: "Happy clients" },
{ value: "150+", label: "Interior completed" },
];

export default function About() {
  return (
    <section id="about" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* lg+: dono columns same height (items-stretch), left image right content ke saath top/bottom align */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-14 xl:gap-20">
          {/* Images */}
          <div className="relative mx-auto w-full max-w-[560px] pb-12 pr-8 sm:max-w-[620px] sm:pb-16 sm:pr-16 lg:mx-0 lg:min-h-[560px] lg:max-w-none">
            {/* Main image: mobile/tablet pe aspect ratio, lg+ pe poori column height */}
            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/5] lg:absolute lg:bottom-16 lg:left-0 lg:right-16 lg:top-0 lg:aspect-auto lg:w-auto">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80"
                alt="Bright living room designed by InterioNest"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>

            {/* Small overlapping image */}
            <div className="absolute bottom-0 right-0 aspect-square w-[50%] overflow-hidden border-[6px] border-white sm:border-[10px] lg:w-[44%] xl:w-[46%]">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80"
                alt="Modern kitchen interior detail"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>

            {/* Badge */}
            <div className="absolute left-3 top-6 bg-[#2B2420] px-4 py-4 text-white sm:left-0 sm:top-8 sm:px-6 sm:py-5 lg:-left-4">
              <p className="font-heading text-3xl font-semibold leading-none text-[#D4A96A] sm:text-4xl">
                12+
              </p>
              <p className="font-body mt-2 text-[11px] font-medium uppercase tracking-[0.12em] sm:text-xs">
                Years of
                <br />
                design
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="font-heading text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-[#2B2420] sm:text-4xl xl:text-5xl">
                We design homes
                <br className="hidden sm:block" /> you love coming back to
              </h2>

              <p className="font-body mt-5 max-w-[560px] text-[15px] leading-relaxed text-[#5C524A] sm:mt-6 sm:text-base">
                InterioNest is an interior design and architecture studio that turns ideas into
                living spaces. We listen first, plan carefully, and build with craftsmen we trust,
                so the final home feels like you, not like a catalogue.
              </p>

              <ul className="mt-8 grid gap-x-8 gap-y-6 sm:mt-10 sm:grid-cols-2 sm:gap-y-8">
                {features.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4A96A] text-xl text-[#B98A4A] sm:h-12 sm:w-12 sm:text-2xl">
                      <Icon />
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-[#2B2420]">
                        {title}
                      </h3>
                      <p className="font-body mt-1 text-sm leading-relaxed text-[#5C524A]">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom row: lg+ pe neeche align hota hai, left ki small image ke saath */}
            <div className="mt-10 flex flex-col gap-8 border-t border-[#2B2420]/15 pt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between lg:mt-10 xl:flex-nowrap">
              <dl className="flex gap-6 sm:gap-10 xl:gap-12">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-heading text-3xl font-semibold text-[#2B2420] sm:text-4xl">
                      {s.value}
                    </dt>
                    <dd className="font-body mt-1 text-xs text-[#5C524A]">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}