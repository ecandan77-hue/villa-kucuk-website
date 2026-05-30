import { AccommodationGallery } from "@/components/AccommodationGallery";
import { ContactFooter } from "@/components/ContactFooter";
import { FeatureGrid } from "@/components/FeatureGrid";
import { HeroMedia } from "@/components/HeroMedia";
import { NarrativeBlock } from "@/components/NarrativeBlock";

export default function Home() {
  return (
    <>
      <HeroMedia />

      <main>
        <NarrativeBlock eyebrow="Welcome" heading="A villa, not a hotel.">
          <p>
            Villa Küçük is a two-bedroom detached villa in Kalkan&rsquo;s
            sought-after Ortaalan district. Natural stone walls, terracotta
            floors, and warm wooden furnishings. Pass through the wrought-iron
            gate and you arrive at a home, not a check-in desk.
          </p>
          <p>
            A villa to be lived in slowly: open the patio doors over breakfast,
            walk down to the harbour for lunch, take the afternoon by the pool.
            Built for whoever you&rsquo;re sharing the summer with.
          </p>
        </NarrativeBlock>

        <FeatureGrid />

        <AccommodationGallery />

        <NarrativeBlock
          eyebrow="The way to travel"
          heading="A different kind of luxury."
          accent="terracotta"
        >
          <p>
            No key card, no buffet, no resort fee. Just a quiet vine-shaded
            courtyard, a complimentary welcome pack on arrival, and a number
            that goes through to a real person, the people who look after the
            villa, year after year.
          </p>
        </NarrativeBlock>
      </main>

      <ContactFooter />
    </>
  );
}
