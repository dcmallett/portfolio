import { profile, skills } from "@/data/portfolio";
import Section from "./Section";
import SkillIcon from "./SkillIcon";
import { Reveal, StaggerItem, StaggerList } from "./motion";

export default function About() {
  return (
    <Section id="about" eyebrow="01. About" title="A bit about me">
      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="md:col-span-2">
          <div className="glass h-full space-y-4 rounded-2xl p-6 text-base leading-relaxed text-zinc-300 sm:p-8">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="text-sm text-zinc-500">📍 {profile.location}</p>
          </div>
        </Reveal>

        <div className="space-y-6 md:col-span-3">
          {skills.map((s) => (
            <div key={s.group}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">{s.group}</h3>
              <StaggerList className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
                {s.items.map((item) => (
                  <StaggerItem
                    key={item}
                    title={item}
                    className="glass group flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center transition duration-300 hover:-translate-y-1 hover:bg-white/10"
                  >
                    <SkillIcon name={item} className="h-7 w-7 transition duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_currentColor]" />
                    <span className="text-xs leading-tight text-zinc-400 group-hover:text-zinc-100">{item}</span>
                  </StaggerItem>
                ))}
              </StaggerList>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
