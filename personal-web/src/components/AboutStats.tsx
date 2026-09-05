"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function AboutStats() {
  return (
    <section
      id="about"
      className="bg-brand-50 px-4 py-20 text-brand-800 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <motion.p
          className="text-xs tracking-[0.22em] text-brand-500 uppercase"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Positioning
        </motion.p>
        <motion.h2
          className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.title}
        </motion.h2>

        <div className="mt-14 divide-y divide-brand-200 border-y border-brand-200">
          <motion.div
            className="grid grid-cols-1 items-center gap-6 py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-10 md:py-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={fadeUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.2em] text-brand-500 uppercase">
              Company
            </p>
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden sm:h-12 sm:w-12">
                <Image
                  src="/images/company-logo.png"
                  alt={`${profile.company} logo`}
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <p className="text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
                {profile.company}
              </p>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 items-center gap-6 py-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-10 md:py-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs tracking-[0.2em] text-brand-500 uppercase">
              Location
            </p>
            <p className="text-2xl font-medium tracking-tight sm:text-3xl md:text-4xl">
              {profile.location}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
