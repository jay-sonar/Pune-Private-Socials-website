type Section = {
  title: string;
  body: string[];
};

export function PolicyPage({ title, intro, sections }: { title: string; intro: string; sections: Section[] }) {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-sm font-semibold uppercase tracking-[.22em] text-mint">Pune Private Socials</p>
      <h1 className="mt-3 text-4xl font-black">{title}</h1>
      <p className="mt-4 max-w-3xl text-white/68">{intro}</p>
      <div className="mt-8 space-y-5">
        {sections.map(section => (
          <section className="glass rounded-2xl p-6" key={section.title}>
            <h2 className="text-2xl font-bold">{section.title}</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-white/70">
              {section.body.map(item => <p key={item}>{item}</p>)}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
