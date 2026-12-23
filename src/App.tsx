/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ComingSoonSection } from './components/ComingSoonSection';
import { Footer } from './components/Footer';
import { GameCard } from './components/GameCard';
import { GameDetailModal } from './components/GameDetailModal';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { StudioEthos } from './components/StudioEthos';
import {
  CATEGORY_FILTERS,
  GAMES,
  type GameCategory,
  type GameEntry,
} from './data/games';
import {
  type IdeaSubmission,
  createIdeaSubmission,
  filterGamesByCategory,
  getCountLabel,
  safeParseIdeas,
  safeParseStringArray,
  toggleBookmarkId,
} from './utils/catalog';

const BOOKMARKS_KEY = 'ghost-game:upcoming-bookmarks:v1';
const IDEAS_KEY = 'ghost-game:community-ideas:v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<GameCategory>('all');
  const [selectedGame, setSelectedGame] = useState<GameEntry | null>(null);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      return safeParseStringArray(window.localStorage.getItem(BOOKMARKS_KEY));
    } catch {
      return [];
    }
  });

  const [ideas, setIdeas] = useState<IdeaSubmission[]>(() => {
    try {
      return safeParseIdeas(window.localStorage.getItem(IDEAS_KEY));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarkedIds));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [ideas]);

  const visibleGames = useMemo(
    () => filterGamesByCategory(GAMES, activeCategory),
    [activeCategory]
  );

  const scrollToGames = () => {
    const el = document.getElementById('games');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleBookmark = (conceptId: string) => {
    setBookmarkedIds((prev) => toggleBookmarkId(prev, conceptId));
  };

  const handleSubmitIdea = (title: string, mood: string) => {
    const entry = createIdeaSubmission(title, mood);
    setIdeas((prev) => [entry, ...prev].slice(0, 12));
  };

  const handleRemoveIdea = (ideaId: string) => {
    setIdeas((prev) => prev.filter((item) => item.id !== ideaId));
  };

  const isAllView = activeCategory === 'all';

  return (
    <div className="relative min-h-screen bg-[#06080b] text-[#f1f4f6]">
      {/* Ambient optical refractive light wells behind frosted glass panels */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="ambient-orb-1 absolute -top-28 -left-20 h-[560px] w-[560px] rounded-full bg-[#1f7258]/32 blur-[125px]" />
        <div className="ambient-orb-2 absolute top-[18%] -right-24 h-[600px] w-[600px] rounded-full bg-[#2b586d]/30 blur-[135px]" />
        <div className="ambient-orb-1 absolute bottom-[10%] left-[20%] h-[460px] w-[460px] rounded-full bg-[#6d4630]/20 blur-[128px]" />
        <div className="ambient-orb-2 absolute top-[52%] left-[44%] h-[380px] w-[380px] rounded-full bg-[#364d63]/18 blur-[130px]" />
        <div className="optical-grain absolute inset-0 opacity-60" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onJumpToGames={scrollToGames} />

        <main className="flex-1">
          <Hero onJumpToGames={scrollToGames} />

          <section id="games" className="scroll-mt-20 py-10 sm:py-14">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.05em] text-[#98a2aa]">
                    Game Library
                    <span aria-hidden="true" className="mx-2 text-white/25">
                      ·
                    </span>
                    <span className="font-mono-num text-[#cbd3d9]">
                      {getCountLabel(visibleGames.length)}
                    </span>
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#f5f8fa] sm:text-4xl">
                    Select a world to play
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter games by genre"
                  className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-2xl border border-white/[0.09] bg-white/[0.035] p-1 backdrop-blur-xl"
                >
                  {CATEGORY_FILTERS.map((filter) => {
                    const isActive = activeCategory === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(filter.id)}
                        className={`min-h-9 rounded-xl px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                            : 'text-[#98a2aa] hover:text-[#e5ebef]'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className={`mt-8 grid gap-6 ${
                  isAllView
                    ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-1 md:grid-cols-2'
                }`}
              >
                {visibleGames.map((game) => (
                  <GameCard
                    key={game.id}
                    game={game}
                    onInspect={setSelectedGame}
                    featuredSpan={isAllView && Boolean(game.wide)}
                  />
                ))}
              </div>
            </div>
          </section>

          <ComingSoonSection
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            ideas={ideas}
            onSubmitIdea={handleSubmitIdea}
            onRemoveIdea={handleRemoveIdea}
          />

          <StudioEthos />
        </main>

        <Footer />
      </div>

      <GameDetailModal
        game={selectedGame}
        onClose={() => setSelectedGame(null)}
      />
    </div>
  );
}
