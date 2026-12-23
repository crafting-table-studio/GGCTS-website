import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { STUDIO_INFO } from '../data/games';

interface NavbarProps {
  onJumpToGames: () => void;
}

const NAV_LINKS = [
  { href: '#games', label: 'Games' },
  { href: '#ethos', label: 'Atmosphere' },
  { href: '#upcoming', label: 'Upcoming' },
  { href: STUDIO_INFO.repoUrl, label: 'Archive', external: true },
];

export function Navbar({ onJumpToGames }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="glass-nav sticky top-0 z-40 w-full">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#f1f4f6] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
        >
          Ghost Game
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#98a2aa]"
        >
          {NAV_LINKS.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#f1f4f6] hover:underline underline-offset-8 decoration-white/25"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#f1f4f6] hover:underline underline-offset-8 decoration-white/25"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToGames}
            className="glass-button-primary rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore Games
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="glass-button-secondary inline-flex h-10 w-10 items-center justify-center rounded-xl md:hidden cursor-pointer shrink-0"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#080b0f]/95 px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#d4dce2] transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
