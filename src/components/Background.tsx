// Fixed, slowly drifting colour blobs + faint grid. The glass panels blur this.
export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-emerald-500/25 blur-[120px] motion-safe:animate-blob" />
      <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-sky-500/20 blur-[120px] motion-safe:animate-blob [animation-delay:-7s]" />
      <div className="absolute -bottom-40 left-1/3 h-[32rem] w-[32rem] rounded-full bg-violet-500/20 blur-[120px] motion-safe:animate-blob [animation-delay:-14s]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
    </div>
  );
}
