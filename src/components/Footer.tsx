import { GAMES, STUDIO_INFO } from '../data/games';

export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/[0.08] bg-[#050709]/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#f1f4f6]"
          >
            Ghost Game
          </a>
          <p className="mt-1 text-xs text-[#8f99a1]">
            {STUDIO_INFO.studioName} · {STUDIO_INFO.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer game links"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#a3aeb6]"
        >
          {GAMES.map((game) => (
            <a
              key={game.id}
              href={game.playUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-white"
            >
              {game.title}
            </a>
          ))}
          <a
            href={STUDIO_INFO.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            GitHub
          </a>
        </nav>

        <p className="text-xs text-[#737e86] whitespace-nowrap">
          © 2026 {STUDIO_INFO.studioName}
        </p>
      </div>
    </footer>
  );
}
