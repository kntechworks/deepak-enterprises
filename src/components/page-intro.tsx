export function PageIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="border-b border-line bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-16">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-soft">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-5xl leading-[0.95] text-paper sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-paper/75">{copy}</p>
      </div>
    </section>
  );
}
