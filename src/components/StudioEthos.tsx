export function StudioEthos() {
  const pillars = [
    {
      index: '01',
      title: 'Zero ads, zero interruptions',
      description: 'Every title opens directly into the quiet space it was built for, with no banners or reward timers.',
    },
    {
      index: '02',
      title: 'Instant browser play',
      description: 'Designed to run smoothly in desktop and mobile browsers without sign-ups, installs, or heavy downloads.',
    },
    {
      index: '03',
      title: 'Unhurried atmosphere',
      description: 'Soft soundscapes, gentle lighting, and forgiving pacing made for decompression between busy moments.',
    },
  ];

  return (
    <section id="ethos" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="border-t border-white/[0.09] pt-10 sm:pt-12">
          <div className="max-w-lg">
            <p className="text-xs font-medium tracking-[0.05em] text-[#98a2aa]">
              Studio Ethos
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#f3f6f8] sm:text-3xl">
              Designed like a quiet room, not an arcade loud enough to shout.
            </h2>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
            {pillars.map((pillar) => (
              <div key={pillar.index} className="space-y-2.5">
                <span className="font-mono-num text-xs text-[#7ccfa5]">{pillar.index}</span>
                <h3 className="font-display text-lg font-medium text-[#f1f4f6]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-[1.65] text-[#9ca7b0]">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
