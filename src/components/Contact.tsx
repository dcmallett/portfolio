import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import Section from "./Section";
import { Reveal } from "./motion";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="04. Contact" title="Let's work together">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div aria-hidden="true" className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

          <p className="relative max-w-xl text-lg leading-relaxed text-zinc-300">
            {profile.availableForWork
              ? "I'm currently looking for new roles and interesting projects. Whether you have a position in mind or just want to say hi, my inbox is always open."
              : "I'm not actively looking for new roles right now, but I'm always happy to chat about interesting projects or just say hi. My inbox is always open."}
          </p>
          <div className="relative mt-8 flex flex-wrap gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:bg-emerald-300"
            >
              <MailIcon className="h-4 w-4" /> {profile.email}
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <LinkedInIcon className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
