import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile, projects } from "@/data/portfolio";
import { ProjectThumb } from "@/components/ProjectCard";
import { ArrowLeftIcon, ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import SkillIcon from "@/components/SkillIcon";
import { Reveal } from "@/components/motion";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: `${project.title} — ${profile.name}`, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="py-12 sm:py-16">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white">
        <ArrowLeftIcon /> All projects
      </Link>

      <header className="mt-8">
        <p className="font-mono text-sm text-emerald-400">
          {project.year}
          {project.status && ` · ${project.status}`}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">{project.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-400">{project.summary}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-300">
              View live <ArrowUpRightIcon />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">
              <GitHubIcon className="h-4 w-4" /> Source code
            </a>
          )}
        </div>
      </header>

      <Reveal delay={0.1}>
        <ProjectThumb project={project} className="glass mt-10 aspect-video rounded-2xl" />
      </Reveal>

      <Reveal delay={0.2} className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="glass space-y-4 rounded-2xl p-6 leading-relaxed text-zinc-300 sm:p-8 md:col-span-2">
          <h2 className="text-xl font-semibold text-white">Overview</h2>
          {project.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <h2 className="pt-6 text-xl font-semibold text-white">Highlights</h2>
          <ul className="list-disc space-y-2 pl-5 marker:text-emerald-400">
            {project.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        </div>

        <aside className="glass h-fit rounded-2xl p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Tech stack</h2>
          <ul className="mt-4 space-y-3">
            {project.tags.map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm text-zinc-200">
                <SkillIcon name={t} className="h-5 w-5" />
                {t}
              </li>
            ))}
          </ul>
        </aside>
      </Reveal>
    </article>
  );
}
