import type { ReactNode } from "react";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

type NarrativeBlockProps = {
  eyebrow?: string;
  heading: string;
  children: ReactNode;
  align?: "center" | "left";
  accent?: "olive" | "terracotta";
  className?: string;
};

export function NarrativeBlock({
  eyebrow,
  heading,
  children,
  align = "center",
  accent = "olive",
  className = "",
}: NarrativeBlockProps) {
  const alignment =
    align === "center"
      ? "text-center items-center mx-auto"
      : "text-left items-start";

  const accentClass = accent === "olive" ? "text-olive" : "text-terracotta";

  return (
    <section
      className={`px-6 py-24 sm:px-12 sm:py-32 lg:py-40 ${className}`.trim()}
    >
      <RevealGroup
        stagger={0.14}
        className={`flex max-w-3xl flex-col gap-8 ${alignment}`}
      >
        {eyebrow ? (
          <RevealItem>
            <p
              className={`text-[0.7rem] uppercase tracking-[0.45em] ${accentClass}`}
            >
              {eyebrow}
            </p>
          </RevealItem>
        ) : null}
        <RevealItem>
          <h2 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl text-charcoal">
            {heading}
          </h2>
        </RevealItem>
        <RevealItem>
          <div className="space-y-6 text-base font-light leading-relaxed text-charcoal/75 sm:text-lg">
            {children}
          </div>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
