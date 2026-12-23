import { ArrowUpRight, Info } from 'lucide-react';
import type { GameEntry } from '../data/games';
import { GameArtwork } from './GameArtwork';

interface GameCardProps {
  game: GameEntry;
  onInspect: (game: GameEntry) => void;
  featuredSpan?: boolean;
}

export function GameCard({ game, onInspect, featuredSpan = false }: GameCardProps) {
  return (
    <article
      className={`glass-card group flex flex-col justify-between overflow-hidden rounded-[26px] p-4 sm:p-5 ${
        featuredSpan ? 'lg:col-span-2' : 'lg:col-span-1'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: game.ambientGradient }}
      />

      <div className="relative">
        <a
          href={game.playUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Play ${game.title} — opens directly in a new tab`}
          className="block rounded-[20px] focus-visible:outline-none"
        >
          <GameArtwork gameId={game.id} />
        </a>

        <div className="mt-5 px-1">
          <div className="flex items-center gap-2 text-xs text-[#98a2aa]">
            <span className="font-mono-num text-[#d4dce2]">{game.index}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{game.categoryLabel}</span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span>{game.pace}</span>
          </div>

          <a
            href={game.playUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-baseline gap-2 group/title"
          >
            <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#f3f6f8] transition-colors group-hover/title:text-white sm:text-[26px]">
              {game.title}
            </h3>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[#98a2aa] transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 group-hover/title:text-[#38b87c]"
              aria-hidden="true"
            />
          </a>

          <p className="mt-2 text-sm leading-[1.62] text-[#a3aeb6]">
            {game.description}
          </p>
        </div>
      </div>

      <div className="relative mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] px-1 pt-4">
        <button
          type="button"
          onClick={() => onInspect(game)}
          aria-label={`View details for ${game.title}`}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[#b8c2c9] transition-colors hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Details</span>
        </button>

        <a
          href={game.playUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button-secondary inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[#f1f4f6] whitespace-nowrap shrink-0"
        >
          <span>Play Now</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#38b87c]" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
