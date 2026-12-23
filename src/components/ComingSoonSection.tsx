import { ArrowUpRight, Bookmark, Check, Send, Trash2 } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { STUDIO_INFO, UPCOMING_CONCEPTS } from '../data/games';
import {
  type IdeaSubmission,
  validateIdeaInput,
} from '../utils/catalog';

interface ComingSoonSectionProps {
  bookmarkedIds: string[];
  onToggleBookmark: (conceptId: string) => void;
  ideas: IdeaSubmission[];
  onSubmitIdea: (title: string, mood: string) => void;
  onRemoveIdea: (ideaId: string) => void;
}

export function ComingSoonSection({
  bookmarkedIds,
  onToggleBookmark,
  ideas,
  onSubmitIdea,
  onRemoveIdea,
}: ComingSoonSectionProps) {
  const [title, setTitle] = useState('');
  const [mood, setMood] = useState('');
  const [errors, setErrors] = useState<{ title?: string; mood?: string }>({});
  const [justSubmitted, setJustSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateIdeaInput(title, mood);
    if (!validation.valid) {
      setErrors(validation.errors);
      setJustSubmitted(false);
      return;
    }

    onSubmitIdea(title, mood);
    setTitle('');
    setMood('');
    setErrors({});
    setJustSubmitted(true);
  };

  return (
    <section id="upcoming" className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="glass-panel overflow-hidden rounded-[30px] p-6 sm:p-9 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-8 h-72 w-72 rounded-full bg-[#38b87c]/14 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.05em] text-[#98a2aa]">
                <span className="font-mono-num text-[#d4dce2]">05</span>
                <span aria-hidden="true" className="mx-2 text-white/25">
                  ·
                </span>
                <span>Studio Horizon</span>
              </p>

              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.025em] text-[#f5f8fa] sm:text-4xl">
                New games launching soon
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-[1.68] text-[#a3aeb6] sm:text-[15px]">
                More free, ad-free worlds are quietly in progress at Crafting Table Studio. Bookmark
                the sketches you want to see next or watch the repository for new drops.
              </p>

              <div className="mt-7 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                {UPCOMING_CONCEPTS.map((concept) => {
                  const isSaved = bookmarkedIds.includes(concept.id);
                  return (
                    <div
                      key={concept.id}
                      className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="max-w-md">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg font-medium text-[#f1f4f6]">
                            {concept.title}
                          </h3>
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                          <span className="text-xs text-[#98a2aa]">{concept.genre}</span>
                        </div>
                        <p className="mt-1 text-xs leading-[1.55] text-[#98a2aa] sm:text-[13px]">
                          {concept.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(concept.id)}
                        aria-pressed={isSaved}
                        aria-label={
                          isSaved
                            ? `Remove bookmark for ${concept.title}`
                            : `Bookmark ${concept.title}`
                        }
                        className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                          isSaved
                            ? 'bg-[#38b87c]/20 text-[#9ce8c2] border border-[#38b87c]/40'
                            : 'glass-button-secondary text-[#dce3e8]'
                        }`}
                      >
                        {isSaved ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>{isSaved ? 'Bookmarked' : 'Bookmark'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={STUDIO_INFO.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#e5ebef] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#9ce8c2] hover:decoration-[#38b87c]/60"
                >
                  <span>Follow releases on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {bookmarkedIds.length > 0 && (
                  <span className="text-xs text-[#98a2aa]">
                    {bookmarkedIds.length} bookmarked locally
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-white/[0.08] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-9">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#f3f6f8]">
                  Suggest a calm game
                </h3>
                <p className="mt-2 text-xs leading-[1.6] text-[#98a2aa] sm:text-[13px]">
                  Have a peaceful setting in mind? Save a concept note below — entries stay private
                  in your browser.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="idea-title"
                      className="block text-xs font-medium text-[#cbd3d9]"
                    >
                      Game title
                    </label>
                    <input
                      id="idea-title"
                      type="text"
                      value={title}
                      onChange={(event) => {
                        setTitle(event.target.value);
                        if (errors.title) {
                          setErrors((prev) => ({ ...prev, title: undefined }));
                        }
                        if (justSubmitted) setJustSubmitted(false);
                      }}
                      placeholder="e.g. Harbor Lights"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-white/12 bg-black/30 px-3.5 py-2.5 text-sm text-[#f1f4f6] placeholder:text-[#69737b] transition-colors focus:border-[#38b87c]/60"
                    />
                    {errors.title && (
                      <p role="alert" className="mt-1.5 text-xs text-[#f2a08c]">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="idea-mood"
                      className="block text-xs font-medium text-[#cbd3d9]"
                    >
                      Setting or atmosphere
                    </label>
                    <textarea
                      id="idea-mood"
                      rows={3}
                      value={mood}
                      onChange={(event) => {
                        setMood(event.target.value);
                        if (errors.mood) {
                          setErrors((prev) => ({ ...prev, mood: undefined }));
                        }
                        if (justSubmitted) setJustSubmitted(false);
                      }}
                      placeholder="Slow ferry deck in gentle fog, distant bell..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-black/30 px-3.5 py-2.5 text-sm text-[#f1f4f6] placeholder:text-[#69737b] transition-colors focus:border-[#38b87c]/60"
                    />
                    {errors.mood && (
                      <p role="alert" className="mt-1.5 text-xs text-[#f2a08c]">
                        {errors.mood}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="glass-button-primary inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save Concept</span>
                  </button>

                  {justSubmitted && (
                    <p
                      role="status"
                      className="text-xs text-[#9ce8c2]"
                    >
                      Concept saved to your browser wishlist.
                    </p>
                  )}
                </form>
              </div>

              {ideas.length > 0 && (
                <div className="mt-6 border-t border-white/[0.08] pt-4">
                  <p className="text-xs font-medium text-[#98a2aa]">
                    Your saved notes ({ideas.length})
                  </p>
                  <ul className="mt-2.5 max-h-36 space-y-2 overflow-y-auto pr-1">
                    {ideas.map((idea) => (
                      <li
                        key={idea.id}
                        className="flex items-start justify-between gap-2 text-xs leading-[1.5]"
                      >
                        <span>
                          <span className="font-medium text-[#e5ebef]">{idea.title}</span>
                          <span aria-hidden="true" className="mx-1.5 text-white/25">
                            ·
                          </span>
                          <span className="text-[#98a2aa]">{idea.mood}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveIdea(idea.id)}
                          aria-label={`Remove saved concept ${idea.title}`}
                          className="shrink-0 rounded-md p-1 text-[#737e86] transition-colors hover:bg-white/[0.06] hover:text-[#e5ebef] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
