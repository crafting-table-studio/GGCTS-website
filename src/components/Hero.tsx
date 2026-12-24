import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { type PointerEvent, useRef, useState } from 'react';
import { STUDIO_INFO } from '../data/games';

interface HeroProps {
  onJumpToGames: () => void;
}

const STUDIO_METRICS = [
  { value: '04', label: 'Playable worlds' },
  { value: '00', label: 'Ads or popups' },
  { value: '100%', label: 'Free in browser' },
  { value: '01+', label: 'New drops ahead' },
];

export function Hero({ onJumpToGames }: HeroProps) {
  const prismRef = useRef<HTMLDivElement>(null);
  const [logoFailed, setLogoFailed] = useState(false);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = prismRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    node.style.setProperty('--mx', `${x.toFixed(1)}%`);
    node.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  return (
    <section id="top" className="relative pt-10 pb-14 sm:pt-14 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.06em] text-[#98a2aa]">
              <span>{STUDIO_INFO.studioName}</span>
              <span aria-hidden="true" className="mx-2 text-white/25">
                ·
              </span>
              <span>Free &amp; ad-free collection</span>
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.4rem,5.1vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#f5f8fa]">
              Quiet worlds built for unhurried play.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.68] text-[#a5b0b8] sm:text-[17px]">
              Ghost Game gathers calm, browser-ready experiments crafted for slow evenings. Click
              any title to launch directly in your browser — no downloads, no accounts, and no ads.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <button
                type="button"
                onClick={onJumpToGames}
                className="glass-button-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Browse Games</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={STUDIO_INFO.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button-secondary inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium whitespace-nowrap shrink-0"
              >
                <span>Open Official Hub</span>
                <ArrowUpRight className="h-4 w-4 text-[#98a2aa]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              ref={prismRef}
              onPointerMove={handlePointerMove}
              className="glass-panel glass-prism h-full rounded-[30px] p-5 sm:p-6"
            >
              <div className="glass-sheen pointer-events-none absolute inset-0 rounded-[30px]" />

              <div className="relative flex h-full flex-col justify-between gap-5">
                <div className="flex items-center justify-between text-xs text-[#98a2aa]">
                  <span>Studio Emblem</span>
                  <span className="font-mono-num text-[#c8d2d8]">2026</span>
                </div>

                <div className="relative flex items-center justify-center py-2">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-60 w-60 rounded-full bg-[#38b87c]/26 blur-3xl"
                  />
                  <div className="animate-float-gentle relative rounded-[28px] border border-white/15 bg-white/[0.06] p-2.5 backdrop-blur-xl shadow-[0_28px_60px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.22)]">
                    <div className="relative h-56 w-56 overflow-hidden rounded-[20px] border border-[#1a2b2d]/10 bg-[#f0f3f2] shadow-[inset_0_0_24px_rgba(20,42,40,0.06)] sm:h-64 sm:w-64">
                      {logoFailed ? (
                        <div className="flex h-full w-full flex-col items-center justify-center rounded-[14px] bg-[#eef2f0] text-[#17282b]">
                          <span className="font-display text-2xl font-bold tracking-tight">
                            GHOST GAME
                          </span>
                          <span className="mt-1 text-xs text-[#4b6064]">Crafting Table Studio</span>
                        </div>
                      ) : (
                        <img
                          src={`${import.meta.env.BASE_URL}${STUDIO_INFO.logoPath}`}
                          alt="Ghost Game official emblem showing a friendly white ghost floating over green grass above the Ghost Game wordmark"
                          referrerPolicy="no-referrer"
                          onError={() => setLogoFailed(true)}
                          className="h-full w-full scale-[1.24] object-contain mix-blend-multiply"
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#98a2aa]">
                  <span>Instant web launch</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>Zero trackers</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span>Free forever</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel mt-10 grid grid-cols-2 divide-x divide-y divide-white/[0.07] rounded-[24px] sm:grid-cols-4 sm:divide-y-0">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-5 sm:px-7 sm:py-6">
              <div className="font-mono-num text-2xl font-medium tracking-tight text-[#f1f4f6] sm:text-[28px]">
                {metric.value}
              </div>
              <div className="mt-1 text-xs text-[#98a2aa] sm:text-[13px]">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
