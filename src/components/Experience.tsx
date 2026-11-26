import { experience } from "@/data/portfolio";
import Section from "./Section";
import { Reveal } from "./motion";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="03. Experience" title="Where I've worked">
      <ol className="relative space-y-6 border-l border-white/10 pl-8">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.role}`} className="relative">
            <span className="absolute -left-[39px] top-7 h-3.5 w-3.5 rounded-full border-2 border-emerald-400 bg-zinc-950 shadow-[0_0_12px_rgb(52_211_153/0.8)]" />
            <Reveal delay={i * 0.1}>
              <div className="glass rounded-2xl p-6 transition duration-300 hover:bg-white/10">
                <p className="font-mono text-xs text-zinc-500">{job.period}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {job.role} <span className="text-emerald-300">· {job.company}</span>
                </h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-400 marker:text-emerald-400/60">
                  {job.points.map((pt, j) => (
                    <li key={j}>{pt}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
