"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import Section from "./Section";
import { Reveal, ease } from "./motion";

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const tags = useMemo(() => ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags))).sort()], []);

  const shown = useMemo(() => {
    const list = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));
    // featured projects first
    return [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [filter]);

  return (
    <Section id="projects" eyebrow="02. Projects" title="Things I've built">
      <Reveal>
        <div className="glass mb-8 inline-flex flex-wrap gap-1 rounded-2xl p-1.5" role="group" aria-label="Filter projects by technology">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              aria-pressed={filter === t}
              className={`relative rounded-xl px-3 py-1.5 text-sm transition ${
                filter === t ? "text-zinc-950" : "text-zinc-400 hover:text-white"
              }`}
            >
              {filter === t && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-xl bg-emerald-400"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative font-medium">{t}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
