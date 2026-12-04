import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaInstagram, FaBehance } from "react-icons/fa6";

const portrait = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&crop=faces&w=800&h=1000&q=80`;

const team = [
  {
    name: "Aarav Mehta",
    role: "Founder & Principal Architect",
    bio: "Leads every project from first sketch to handover, with 12+ years in residential and commercial design.",
    image: portrait("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    name: "Riya Kapoor",
    role: "Head of Interior Design",
    bio: "Turns client stories into calm, layered spaces with a sharp eye for colour, light and material.",
    image: portrait("photo-1494790108377-be9c29b29330"),
  },
  {
    name: "Kabir Singh",
    role: "Project Manager",
    bio: "Keeps timelines, budgets and site teams aligned so every home is delivered as promised.",
    image: portrait("photo-1500648767791-00dcc994a43e"),
  },
  {
    name: "Naina Verma",
    role: "3D Visualiser",
    bio: "Builds realistic 3D walkthroughs so you can see and approve your home before work begins.",
    image: portrait("photo-1438761681033-6461ffad8d80"),
  },
];

const socials = [
  { icon: FaLinkedinIn, label: "LinkedIn" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaBehance, label: "Behance" },
];

export default function Team() {
  return (
    <section id="team" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 xl:px-6">
        {/* Heading */}
        <div className="grid items-end gap-5 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <h2 className="font-heading text-3xl font-semibold uppercase leading-[1.15] tracking-wide text-[#2B2420] sm:text-4xl xl:text-5xl">
            The people behind
            <br className="hidden sm:block" /> every design
          </h2>
          <p className="font-body max-w-[560px] text-[15px] leading-relaxed text-[#5C524A] sm:text-base">
            A small, hands-on team of architects, designers and site experts who work closely
            with you at every stage of your project.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-x-3 gap-y-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(({ name, role, bio, image }) => (
            <article key={name} className="group">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFE9E0]">
                <Image
                  src={image}
                  alt={`${name}, ${role}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />

                {/* Social icons slide up on hover */}
                <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 xl:pb-5 transition-transform duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0">
                  {socials.map(({ icon: Icon, label }) => (
                    <Link
                      key={label}
                      href="#"
                      aria-label={`${name} on ${label}`}
                      className="flex h-9 w-9 items-center justify-center bg-white text-sm xl:h-10 xl:w-10 xl:text-base text-[#2B2420] transition-colors hover:bg-[#B98A4A] hover:text-white"
                    >
                      <Icon />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 xl:pt-5">
                <h3 className="font-heading text-xl font-semibold text-[#2B2420] sm:text-2xl lg:text-xl xl:text-2xl">
                  {name}
                </h3>
                <p className="font-body mt-1 text-sm font-medium text-[#B98A4A]">{role}</p>
                <p className="font-body mt-3 text-sm leading-relaxed text-[#5C524A] lg:text-[13px] xl:text-sm">{bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}