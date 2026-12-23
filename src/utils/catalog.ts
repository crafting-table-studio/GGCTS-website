import type { GameCategory, GameEntry } from '../data/games';

export interface IdeaSubmission {
  id: string;
  title: string;
  mood: string;
  createdAt: string;
}

export interface IdeaValidationResult {
  valid: boolean;
  errors: {
    title?: string;
    mood?: string;
  };
}

export function filterGamesByCategory(
  games: GameEntry[],
  category: GameCategory
): GameEntry[] {
  if (category === 'all') {
    return games;
  }
  return games.filter((game) => game.category === category);
}

export function findGameById(
  games: GameEntry[],
  id: string | null
): GameEntry | null {
  if (!id) {
    return null;
  }
  return games.find((game) => game.id === id) ?? null;
}

export function getCountLabel(count: number): string {
  if (count === 1) {
    return '1 playable game';
  }
  return `${count} playable games`;
}

export function validateIdeaInput(title: string, mood: string): IdeaValidationResult {
  const trimmedTitle = title.trim();
  const trimmedMood = mood.trim();
  const errors: IdeaValidationResult['errors'] = {};

  if (trimmedTitle.length < 3) {
    errors.title = 'Enter a game name (at least 3 characters).';
  } else if (trimmedTitle.length > 50) {
    errors.title = 'Keep the game name under 50 characters.';
  }

  if (trimmedMood.length < 8) {
    errors.mood = 'Describe the calm setting or feeling (at least 8 characters).';
  } else if (trimmedMood.length > 220) {
    errors.mood = 'Keep your note under 220 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function toggleBookmarkId(currentIds: string[], targetId: string): string[] {
  if (currentIds.includes(targetId)) {
    return currentIds.filter((id) => id !== targetId);
  }
  return [...currentIds, targetId];
}

export function createIdeaSubmission(title: string, mood: string, nowIso = new Date().toISOString()): IdeaSubmission {
  return {
    id: `idea-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: title.trim(),
    mood: mood.trim(),
    createdAt: nowIso,
  };
}

export function safeParseStringArray(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

export function safeParseIdeas(raw: string | null): IdeaSubmission[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is IdeaSubmission =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.mood === 'string' &&
        typeof item.createdAt === 'string'
    );
  } catch {
    return [];
  }
}
