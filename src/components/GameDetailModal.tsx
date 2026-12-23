import { ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { GameEntry } from '../data/games';
import { GameArtwork } from './GameArtwork';

interface GameDetailModalProps {
  game: GameEntry | null;
  onClose: () => void;
}

export function GameDetailModal({ game, onClose }: GameDetailModalProps) {
  useEffect(() => {
    if (!game) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-4 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-game-title"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[28px] p-5 sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[28px] opacity-80"
          style={{ background: game.ambientGradient }}
        />

        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#a5b0b8]">
                <span className="font-mono-num text-[#f1f4f6]">{game.index}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{game.categoryLabel}</span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span>{game.perspective}</span>
              </div>
              <h2
                id="modal-game-title"
                className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.025em] text-[#f5f8fa] sm:text-3xl"
              >
                {game.title}
              </h2>
              <p className="mt-0.5 text-sm text-[#a5b0b8]">{game.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close game details"
              className="glass-button-secondary inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4">
            <GameArtwork gameId={game.id} compact />
          </div>

          <p className="mt-4 text-sm leading-[1.65] text-[#cbd3d9]">
            {game.description}
          </p>

          <div className="mt-4 grid gap-4 border-t border-white/10 pt-4 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[#98a2aa]">
                Atmosphere
              </h3>
              <p className="mt-1.5 text-xs leading-[1.6] text-[#cbd3d9] sm:text-[13px]">
                {game.atmosphereNote}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-[0.04em] text-[#98a2aa]">
                Controls &amp; Pace
              </h3>
              <ul className="mt-1.5 space-y-1.5 text-xs text-[#cbd3d9] sm:text-[13px]">
                {game.controls.map((control) => (
                  <li key={control} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                    <span>{control}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#98a2aa]">
              {game.highlights.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <a
              href={game.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button-primary inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>Launch {game.title}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
