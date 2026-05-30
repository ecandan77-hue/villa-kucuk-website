"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroMedia() {
  return (
    <section className="relative isolate min-h-svh w-full overflow-hidden">
      {/* Slow scale-down on mount for a cinematic settle. */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: EASE }}
        className="absolute inset-0"
      >
        <Image
          src="/assets/hero-background.png"
          alt="Villa Küçük overlooking the Kalkan coastline"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Soft editorial vignette to improve legibility without crushing the image */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/35 via-charcoal/5 to-charcoal/60" />

      <div className="relative z-10 flex min-h-svh flex-col text-linen">
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.4 }}
          className="flex items-center justify-between px-6 py-8 sm:px-12 sm:py-10"
        >
          <p className="font-serif text-xl sm:text-2xl tracking-wide">
            Villa Küçük
          </p>
          <p className="hidden sm:block text-[0.7rem] uppercase tracking-[0.4em] text-linen/85">
            Kalkan · Turkey
          </p>
        </motion.header>

        <div className="flex flex-1 items-end px-6 pb-20 sm:px-12 sm:pb-28 lg:pb-32">
          <div className="max-w-3xl space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, ease: EASE, delay: 0.7 }}
              className="text-[0.7rem] uppercase tracking-[0.45em] text-linen/85"
            >
              A boutique villa above the Mediterranean
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
              className="font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-[5.5rem]"
            >
              An unhurried season
              <br className="hidden sm:block" /> in Kalkan&rsquo;s old town.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, ease: EASE, delay: 1.2 }}
              className="max-w-xl text-base sm:text-lg text-linen/90 font-light leading-relaxed"
            >
              Two bedrooms, a private pool, and a fifteen-minute walk to the
              harbour, held in the quiet of Ortaalan&rsquo;s hillside.
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE, delay: 1.7 }}
          className="px-6 pb-10 sm:px-12 sm:pb-12"
        >
          <p className="text-[0.65rem] uppercase tracking-[0.4em] text-linen/70">
            Scroll to discover
          </p>
        </motion.div>
      </div>
    </section>
  );
}
