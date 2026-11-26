"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";

export function ProjectThumb({ project, className = "" }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-zinc-900 ${className}`}>
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    );
  }
  // Placeholder when no screenshot has been added yet
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-500/25 via-sky-500/10 to-violet-500/25 ${className}`}
    >
      <span className="font-mono text-5xl font-bold text-white/25 transition duration-700 group-hover:scale-110">
        {project.title
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 3)}
      </span>
    </div>
  );
}

const statusStyles: Record<NonNullable<Project["status"]>, string> = {
  Live: "bg-emerald-400/15 text-emerald-300 ring-emerald-400/30",
  "In progress": "bg-amber-400/15 text-amber-300 ring-amber-400/30",
  Archived: "bg-zinc-500/15 text-zinc-400 ring-zinc-400/30",
};

export default function ProjectCard({ project }: { project: Project }) {
  // Spotlight that follows the cursor
  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <article
      onMouseMove={onMouseMove}
      className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-emerald-500/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(450px circle at var(--x, 50%) var(--y, 50%), rgb(52 211 153 / 0.12), transparent 45%)",
        }}
      />

      <ProjectThumb project={project} className="aspect-video border-b border-white/10" />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between text-xs text-zinc-500">
          <span className="font-mono">{project.year}</span>
          {project.status && (
            <span className={`rounded-full px-2 py-0.5 ring-1 ${statusStyles[project.status]}`}>{project.status}</span>
          )}
        </div>

        <h3 className="mt-3 text-xl font-semibold text-white">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
            <ArrowUpRightIcon className="ml-1 inline h-4 w-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-emerald-300/90 ring-1 ring-white/10">
              {t}
            </li>
          ))}
        </ul>

        {/* relative z-20 keeps these clickable above the card-wide link */}
        <div className="relative z-20 mt-5 flex gap-4 text-sm">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-zinc-300 hover:text-emerald-300">
              Live <ArrowUpRightIcon />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-emerald-300">
              <GitHubIcon className="h-4 w-4" /> Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
