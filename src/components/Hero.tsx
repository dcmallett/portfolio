"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { profile, skills } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { ease } from "./motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

export default function Hero() {
  const stack = skills.flatMap((s) => s.items).slice(0, 3);

  return (
    <section className="grid items-center gap-12 pb-16 pt-16 sm:pb-24 sm:pt-28 lg:grid-cols-[1.4fr_1fr]">
      <motion.div variants={container} initial="hidden" animate="show">
        {profile.availableForWork && (
          <motion.span
            variants={item}
            className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to new opportunities
          </motion.span>
        )}

        <motion.h1 variants={item} className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-emerald-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
            {profile.name}
          </span>
          .
          <span className="block text-zinc-500">{profile.role}.</span>
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/#projects"
              className="block rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-300"
            >
              View my work
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link href="/#contact" className="glass block rounded-xl px-5 py-2.5 text-sm font-semibold text-white">
              Get in touch
            </Link>
          </motion.div>
          <div className="ml-1 flex gap-3 text-zinc-400">
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:-translate-y-0.5 hover:text-white">
              <GitHubIcon className="h-6 w-6" />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:-translate-y-0.5 hover:text-white">
              <LinkedInIcon className="h-6 w-6" />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating glass "code editor" card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.6, ease }}
        className="hidden lg:block"
      >
        <div className="glass motion-safe:animate-float rounded-2xl p-5 font-mono text-[13px] leading-relaxed">
          <div className="mb-4 flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-3 text-xs text-zinc-500">developer.ts</span>
          </div>
          <pre className="overflow-hidden whitespace-pre-wrap text-zinc-300">
            <span className="text-violet-300">const</span> <span className="text-sky-300">developer</span> = {"{\n"}
            {"  "}name: <span className="text-emerald-300">&quot;{profile.name}&quot;</span>,{"\n"}
            {"  "}role: <span className="text-emerald-300">&quot;{profile.role}&quot;</span>,{"\n"}
            {"  "}stack: [{stack.map((s, i) => (
              <span key={s}>
                <span className="text-emerald-300">&quot;{s}&quot;</span>
                {i < stack.length - 1 ? ", " : ""}
              </span>
            ))}],{"\n"}
            {"  "}openToWork: <span className="text-amber-300">{String(profile.availableForWork)}</span>,{"\n"}
            {"};"}
          </pre>
        </div>
      </motion.div>
    </section>
  );
}
