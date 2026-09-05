"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden"
    >
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-brand-800/70 via-brand-800/55 to-brand-800"
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6 sm:py-32 lg:px-8"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative mb-8 h-28 w-28 overflow-hidden rounded-full border border-brand-400/60 shadow-[0_0_0_6px_rgba(33,37,41,0.35)] sm:mb-10 sm:h-36 sm:w-36 md:h-40 md:w-40">
          <Image
            src="/images/profile.jpg"
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(max-width: 640px) 112px, (max-width: 768px) 144px, 160px"
            className="object-cover"
          />
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-brand-50 sm:text-5xl md:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-brand-200 sm:mt-5 sm:text-lg md:text-xl">
          {profile.title}
        </p>
        <p className="mt-2 text-sm tracking-[0.18em] text-brand-400 uppercase sm:text-base">
          {profile.company}
        </p>
      </motion.div>
    </section>
  );
}
