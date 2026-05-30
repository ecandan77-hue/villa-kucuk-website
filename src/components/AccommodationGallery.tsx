import Image from "next/image";
import { MediaReveal } from "@/components/motion/MediaReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const ROOMS = [
  {
    image: "/assets/master-suite.png",
    alt: "The lower-ground master suite at Villa Küçük",
    eyebrow: "The Master Suite",
    title: "Bathed in morning light.",
    body: "Set on the lower ground, the master is generously proportioned and quietly grand. A Super King bed (180 × 200 cm) and a seating area; glass doors that open directly onto a courtyard of mature olive trees.",
  },
  {
    image: "/assets/bathroom-luxury.png",
    alt: "The master en-suite, finished in natural stone with a large walk-in shower",
    eyebrow: "Stone & Water",
    title: "An en-suite finished in stone.",
    body: "Natural materials, soft tones, and a large walk-in shower, designed to feel less like a hotel and more like the quiet luxury of a Mediterranean home.",
  },
];

export function AccommodationGallery() {
  return (
    <section className="bg-linen px-6 py-24 sm:px-12 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl space-y-24 lg:space-y-32">
        <RevealGroup
          stagger={0.14}
          className="mx-auto max-w-2xl text-center"
        >
          <RevealItem>
            <p className="text-[0.7rem] uppercase tracking-[0.45em] text-olive">
              The interior
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-6 font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
              Two bedrooms, of equal standing.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 text-base font-light leading-relaxed text-charcoal/75 sm:text-lg">
              Natural stone walls, terracotta floors, and warm wooden
              furnishings. The villa was built for two couples, or a small
              family, who would rather share the place than divide it.
            </p>
          </RevealItem>
        </RevealGroup>

        {ROOMS.map((room, i) => {
          const imageOnRight = i % 2 === 1;
          return (
            <article
              key={room.eyebrow}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
            >
              <MediaReveal
                className={`relative aspect-[4/5] w-full ${
                  imageOnRight ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={room.image}
                  alt={room.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </MediaReveal>
              <Reveal
                delay={0.15}
                className={`${
                  imageOnRight ? "lg:order-1 lg:justify-self-end" : ""
                }`}
              >
                <div className="max-w-lg space-y-6">
                  <p className="text-[0.7rem] uppercase tracking-[0.45em] text-terracotta">
                    {room.eyebrow}
                  </p>
                  <h3 className="font-serif text-3xl leading-tight text-charcoal sm:text-4xl lg:text-5xl">
                    {room.title}
                  </h3>
                  <p className="text-base font-light leading-relaxed text-charcoal/75 sm:text-lg">
                    {room.body}
                  </p>
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}
