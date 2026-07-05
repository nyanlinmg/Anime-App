"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

const FALLBACK_IMAGE = "/hero-anime.jpg";

interface HeroSectionProps {
  imageSrc: string;
  text: string;
  subtitle?: string;
}

export default function HeroSection({
  imageSrc,
  text,
  subtitle,
}: HeroSectionProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [imageSrc]);

  const src = hasError ? FALLBACK_IMAGE : imageSrc;

  const words = text.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: 0.3,
      },
    },
  } satisfies Variants;

  const letterVariant = {
    hidden: { opacity: 0, y: 10, filter: "blur(3px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.3, ease: "easeOut" },
    },
  } satisfies Variants;

  const totalLetters = text.replace(/\s/g, "").length;

  return (
    <section className="relative flex border-b-2 border-b-gray-500 h-120 w-full items-center overflow-hidden sm:aspect-16/7 sm:h-auto sm:max-h-162.5 lg:aspect-16/6">
      {/* Background image — falls back to a local image if this URL fails to load */}
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover"
        onError={() => setHasError(true)}
      />

      <div className="absolute inset-0 bg-black/70 sm:hidden" />

      <div
        className="absolute inset-0 hidden backdrop-blur-2xl sm:block"
        style={{
          maskImage: "linear-gradient(to right, black 35%, transparent 75%)",
          WebkitMaskImage:
            "linear-gradient(to right, black 35%, transparent 75%)",
        }}
      />

      <div className="absolute inset-0 hidden bg-linear-to-r from-black/70 via-black/30 to-transparent sm:block" />

      <div className="relative z-10 max-w-2xl px-8 sm:px-16">
        <motion.h1
          className="flex flex-wrap text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-6xl"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {words.map((word, wi) => (
            <span key={wi} className="mr-3 inline-flex">
              {word.split("").map((char, ci) => (
                <motion.span
                  key={ci}
                  variants={letterVariant}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.3 + totalLetters * 0.045 + 0.2,
              duration: 0.6,
            }}
            className="mt-4 text-lg text-white/80"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}