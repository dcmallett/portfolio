import { Reveal } from "./motion";

export default function Section({
  id,
  title,
  eyebrow,
  children,
}: {
  id: string;
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-16 sm:py-20">
      <Reveal>
        <p className="font-mono text-sm text-emerald-400">{eyebrow}</p>
        <h2 className="mt-2 flex items-center gap-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
          <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </h2>
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
