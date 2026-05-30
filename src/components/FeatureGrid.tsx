import Image from "next/image";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const PILLARS = [
  {
    image: "/assets/pillar-views.png",
    alt: "Sweeping coastal panorama from Villa Küçük's terrace",
    title: "Panoramic Views",
    body: "An elevated vantage point above the bay. Large patio doors frame the coastline and the pool terrace, with natural light flooding the open-plan living from sunrise until dusk.",
  },
  {
    image: "/assets/pillar-pool.png",
    alt: "The villa's private swimming pool and sunbathing terrace",
    title: "A Private Pool",
    body: "A swimming pool just for you, with a sunbathing terrace and loungers, a traditional stone-masonry BBQ beneath the bougainvillea, and a quiet lower courtyard set among mature olive trees.",
  },
  {
    image: "/assets/pillar-kalkan.png",
    alt: "Kalkan's old town and harbour, a short walk from the villa",
    title: "Fifteen Minutes to Kalkan",
    body: "Set in the sought-after Ortaalan district. Peaceful enough for absolute privacy, yet a leisurely ten to fifteen minute walk to the high street, the restaurants, and the harbour below.",
  },
];

export function FeatureGrid() {
  return (
    <section className="bg-linen px-6 py-24 sm:px-12 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <RevealGroup
          stagger={0.12}
          className="mx-auto mb-20 max-w-2xl text-center sm:mb-24"
        >
          <RevealItem>
            <p className="text-[0.7rem] uppercase tracking-[0.45em] text-olive">
              Three quiet pleasures
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-6 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              The villa, in three movements.
            </h2>
          </RevealItem>
        </RevealGroup>

        <ul className="grid gap-14 md:grid-cols-3 md:gap-10 lg:gap-14">
          {PILLARS.map((pillar, i) => (
            <li key={pillar.title} className="flex flex-col">
              <Reveal delay={i * 0.12} className="flex flex-col">
                <MediaReveal className="relative aspect-[4/5] w-full">
                  <Image
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </MediaReveal>
                <div className="mt-8 space-y-4">
                  <h3 className="font-serif text-2xl text-charcoal lg:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="text-base font-light leading-relaxed text-charcoal/75">
                    {pillar.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
