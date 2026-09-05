"use client";

import { motion } from "framer-motion";
import { profile, profileLinks } from "@/data/profile";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactCard() {
  const links = profileLinks(profile);

  return (
    <section
      id="contact"
      className="bg-brand-800 px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <motion.p
          className="text-xs tracking-[0.22em] text-brand-400 uppercase"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Contact
        </motion.p>
        <motion.h2
          className="mt-3 text-3xl font-semibold tracking-tight text-brand-50 sm:text-4xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          Let’s connect
        </motion.h2>

        <motion.div
          className="mt-10 rounded-3xl border border-brand-700 bg-brand-700/40 p-6 sm:p-8 md:p-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <dl className="space-y-8">
            <div>
              <dt className="text-xs tracking-[0.18em] text-brand-400 uppercase">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-11 items-center break-all text-lg text-brand-50 transition-colors hover:text-brand-200 sm:text-xl"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] text-brand-400 uppercase">
                Phone
              </dt>
              <dd className="mt-2">
                <a
                  href={`tel:${profile.phone1}`}
                  className="inline-flex min-h-11 items-center text-lg text-brand-50 transition-colors hover:text-brand-200 sm:text-xl"
                >
                  {profile.phone1}
                </a>
              </dd>
            </div>
          </dl>

          {links.length > 0 ? (
            <div className="mt-10 flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand-500 bg-brand-800 px-5 text-sm text-brand-100 transition-colors hover:border-brand-300 hover:bg-brand-700"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
