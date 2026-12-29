
import Link from "next/link";
import {
  ArrowRight,
  MoveUpRight,
  ShieldCheck,
  Activity,
  Route,
  Settings2,
} from "lucide-react";

const IMG = "/images";

const solutionFamilies = [
  {
    number: "01",
    name: "TRANSMUTE FLEX",
    title: "Flexible Hose Solutions",
    description:
      "Engineered for movement, vibration and variable operating conditions. Flexible hose solutions for demanding material-transfer applications.",
    image: `${IMG}/5.jpg`,
    href: "/solutions/flexible-hose/",
    features: [
      "Movement and vibration",
      "Flexible routing",
      "Abrasive transfer applications",
      "Dynamic operating zones",
    ],
    label: "ENGINEERED FLEXIBILITY",
  },
  {
    number: "02",
    name: "TRANSMUTE STEEL",
    title: "Steel Pipeline Solutions",
    description:
      "Engineered for strength, long-distance flow and fixed transfer systems where structural stability and dependable routing are important.",
    image: `${IMG}/6.jpg`,
    href: "/solutions/steel-pipeline/",
    features: [
      "Fixed pipeline routes",
      "Structural strength",
      "Long-distance transfer",
      "Stationary operating systems",
    ],
    label: "ENGINEERED STRENGTH",
  },
];

const products = [
  {
    number: "01",
    name: "TRANSMUTE RUBBER HOSE",
    category: "FLEXIBLE TECHNOLOGY",
    description:
      "Reinforced rubber hose designed for movement, vibration and adaptable transfer routes.",
    image: `${IMG}/5.jpg`,
    href: "/solutions/flexible-hose/",
  },
  {
    number: "02",
    name: "TRANSMUTE CERAMIC-LINED RUBBER HOSE",
    category: "FLEXIBLE + WEAR PROTECTION",
    description:
      "Flexible hose construction combined with ceramic wear protection for demanding abrasive-transfer sections.",
    image: `${IMG}/5.jpg`,
    href: "/solutions/flexible-hose/",
  },
  {
    number: "03",
    name: "TRANSMUTE STEEL PIPE",
    category: "RIGID TECHNOLOGY",
    description:
      "Steel pipeline solutions for fixed installations, long routes and demanding transfer environments.",
    image: `${IMG}/6.jpg`,
    href: "/solutions/steel-pipeline/",
  },
  {
    number: "04",
    name: "TRANSMUTE CERAMIC-LINED STEEL PIPE",
    category: "RIGID + WEAR PROTECTION",
    description:
      "Steel pipeline construction with ceramic wear protection for selected abrasive-transfer sections.",
    image: `${IMG}/6.jpg`,
    href: "/solutions/steel-pipeline/",
  },
];

const principles = [
  {
    icon: ShieldCheck,
    title: "ABRASION",
    text: "Consider material wear and the need for suitable wear protection.",
  },
  {
    icon: Activity,
    title: "MOVEMENT",
    text: "Identify vibration, equipment movement and changing operating conditions.",
  },
  {
    icon: Settings2,
    title: "PRESSURE",
    text: "Understand the operating pressure and structural requirements.",
  },
  {
    icon: Route,
    title: "ROUTING",
    text: "Evaluate bends, fixed runs, transitions and discharge locations.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="h-px w-9 shrink-0 bg-[#bd8120]" />
      <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a8751c]">
        {children}
      </span>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <main className="overflow-hidden bg-[#f6f2ea] text-[#1e1f21]">

      {/* HERO */}
      <section className="relative min-h-[540px] overflow-hidden bg-[#eae1d3]">
        <div
          className="absolute inset-y-0 right-0 w-full bg-cover bg-center md:w-[68%]"
          style={{
            backgroundImage: `url(${IMG}/hero.jpeg)`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#f6f2ea] via-[#f6f2ea]/95 via-40% to-transparent" />

        <div className="relative mx-auto flex min-h-[540px] w-full items-center px-[clamp(20px,5vw,90px)] py-16">
          <div className="max-w-[650px]">
            <SectionLabel>TRANSMUTE SOLUTIONS</SectionLabel>

            <h1 className="font-serif text-[clamp(40px,5vw,76px)] font-black uppercase leading-[0.94] tracking-[-0.035em]">
              Integrated
              <br />
              technologies.
              <br />
              <span className="text-[#a8751c]">
                One Transmute standard.
              </span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[14px] leading-[1.7] text-[#454545]">
              Transmute brings together flexible hose and steel pipeline
              technologies within one solutions platform, providing a more
              complete approach to material transfer across different
              operating conditions.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/solutions/flexible-hose/"
                className="inline-flex items-center gap-3 bg-[#bd8120] px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-[#956719]"
              >
                Explore Flexible Solutions
                <ArrowRight size={15} />
              </Link>

              <Link
                href="/solutions/steel-pipeline/"
                className="inline-flex items-center gap-3 border border-black/30 bg-white/60 px-6 py-4 text-[11px] font-bold uppercase tracking-wider transition hover:bg-black hover:text-white"
              >
                Explore Steel Solutions
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 hidden border-t border-black/10 bg-[#f6f2ea]/90 md:block">
          <div className="mx-auto grid max-w-[1450px] grid-cols-4 divide-x divide-black/15 px-8 py-5">
            {[
              ["FLEXIBILITY", "For dynamic conditions"],
              ["STRENGTH", "For fixed transfer systems"],
              ["WEAR PROTECTION", "For abrasive applications"],
              ["SYSTEM THINKING", "One integrated approach"],
            ].map(([title, text]) => (
              <div key={title} className="px-5 text-center">
                <h3 className="text-[10px] font-black uppercase tracking-wider">
                  {title}
                </h3>
                <p className="mt-1 text-[11px] text-[#666]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION FAMILIES */}
      <section className="px-5 py-16 md:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto w-full">
          <SectionLabel>OUR TWO CORE TECHNOLOGIES</SectionLabel>

          <h2 className="max-w-[850px] font-serif text-[clamp(32px,3.5vw,54px)] font-black uppercase leading-[0.98]">
            The right technology.
            <br />
            <span className="text-[#a8751c]">In the right place.</span>
          </h2>

          <p className="mt-5 max-w-[850px] text-[13px] leading-[1.7] text-[#555]">
            Different sections of a transfer system experience different
            demands. Transmute combines complementary flexible and steel
            pipeline technologies to address those requirements.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {solutionFamilies.map((item) => (
              <article
                key={item.number}
                className="group relative min-h-[480px] overflow-hidden bg-[#202426] text-white"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />

                <div className="relative flex min-h-[480px] flex-col justify-between p-[clamp(22px,3vw,42px)]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-bold tracking-[0.2em] text-[#e0b34f]">
                        {item.number}
                      </span>
                      <span className="h-px w-9 bg-[#c9982e]" />
                      <span className="text-[10px] font-bold tracking-[0.2em] text-white/70">
                        {item.label}
                      </span>
                    </div>

                    <h3 className="mt-7 font-serif text-[15px] font-bold uppercase tracking-[0.15em] text-[#e0b34f]">
                      {item.name}
                    </h3>

                    <h2 className="mt-2 max-w-[470px] font-serif text-[clamp(30px,3vw,43px)] font-black uppercase leading-[0.98]">
                      {item.title}
                    </h2>

                    <p className="mt-5 max-w-[400px] text-[13px] leading-[1.65] text-white/80">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    <div className="mb-7 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/25 pt-5">
                      {item.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-[10px] font-medium text-white/85"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 bg-[#d4a13b]" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-3 bg-[#bd8120] px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
                    >
                      Explore {item.name}
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT RANGE */}
      <section className="bg-[#eae1d3] px-5 py-16 md:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto w-full">
          <SectionLabel>THE TRANSMUTE PRODUCT RANGE</SectionLabel>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-[800px] font-serif text-[clamp(30px,3.5vw,52px)] font-black uppercase leading-[0.98]">
              Four solutions.
              <br />
              <span className="text-[#a8751c]">
                One engineered platform.
              </span>
            </h2>

            <p className="max-w-[390px] text-[12px] leading-[1.7] text-[#555]">
              Select the product category according to the transfer section,
              operating conditions and wear requirements.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.number}
                className="group flex min-w-0 flex-col overflow-hidden border border-[#d9cfbf] bg-[#fbf8f2]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#d4cbbd]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 bg-[#1e1f21] px-3 py-2 text-[9px] font-bold tracking-wider text-white">
                    {product.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[9px] font-bold tracking-[0.14em] text-[#a8751c]">
                    {product.category}
                  </span>

                  <h3 className="mt-3 min-h-[48px] font-serif text-[19px] font-black uppercase leading-[1.05]">
                    {product.name}
                  </h3>

                  <p className="mt-3 flex-1 text-[12px] leading-[1.65] text-[#666]">
                    {product.description}
                  </p>

                  <Link
                    href={product.href}
                    className="mt-6 inline-flex items-center gap-2 border-t border-[#d9cfbf] pt-4 text-[10px] font-bold uppercase tracking-wider text-[#966819] transition hover:text-black"
                  >
                    Explore Solution
                    <MoveUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENGINEERING APPROACH */}
      <section className="px-5 py-16 md:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto w-full">
          <SectionLabel>ENGINEERED AROUND THE APPLICATION</SectionLabel>

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <h2 className="font-serif text-[clamp(32px,3.5vw,52px)] font-black uppercase leading-[0.98]">
              Every transfer section has different demands.
            </h2>

            <p className="max-w-[650px] text-[13px] leading-[1.75] text-[#555]">
              The appropriate solution depends on the material being
              transported, wear exposure, pressure, movement and pipeline
              configuration. Understanding these conditions helps determine
              where flexible hose, steel pipe and wear-protection options
              may be appropriate.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="border border-[#d9cfbf] bg-[#fbf8f2] p-6"
                >
                  <Icon size={25} strokeWidth={1.5} className="text-[#b27b20]" />

                  <h3 className="mt-5 text-[13px] font-black uppercase tracking-wider">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[12px] leading-[1.65] text-[#666]">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DARK CTA */}
      <section
        className="relative overflow-hidden bg-[#1e2224] bg-cover bg-center px-5 py-20 text-white md:px-10 lg:px-16 lg:py-24"
        style={{
          backgroundImage: `url(${IMG}/cta-bg.jpg)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#141719]/95 via-[#141719]/80 to-[#141719]/35" />

        <div className="relative mx-auto flex w-full flex-col justify-between gap-9 md:flex-row md:items-center">
          <div className="max-w-[700px]">
            <SectionLabel>A STRONGER FLOW AHEAD</SectionLabel>

            <h2 className="font-serif text-[clamp(34px,4vw,58px)] font-black uppercase leading-[0.96]">
              Let&apos;s engineer
              <br />
              the right solution.
            </h2>

            <p className="mt-5 max-w-[590px] text-[13px] leading-[1.7] text-white/75">
              Tell us about your transfer system and operating conditions.
              Our team can help you explore the appropriate Transmute
              solution for your application.
            </p>
          </div>

          <Link
            href="/contact/"
            className="inline-flex w-fit shrink-0 items-center gap-3 bg-[#bd8120] px-7 py-4 text-[11px] font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-black"
          >
            Talk to an Engineer
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
