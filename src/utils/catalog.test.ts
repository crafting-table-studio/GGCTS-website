import test from 'node:test';
import assert from 'node:assert/strict';
import { GAMES, UPCOMING_CONCEPTS } from '../data/games';
import {
  createIdeaSubmission,
  filterGamesByCategory,
  findGameById,
  getCountLabel,
  safeParseIdeas,
  safeParseStringArray,
  toggleBookmarkId,
  validateIdeaInput,
} from './catalog';

test('games are ordered exactly as requested and carry valid live GitHub Pages URLs', () => {
  assert.deepEqual(
    GAMES.map((g) => g.title),
    ['Chill Block Blast', 'Pools', 'Chill Drive', 'Quiet Rail']
  );

  for (const game of GAMES) {
    assert.ok(
      game.playUrl.startsWith('https://crafting-table-studio.github.io/GHOSTGAME/'),
      `Expected GitHub Pages URL for ${game.title}`
    );
  }
  assert.equal(UPCOMING_CONCEPTS.length, 3);
});

test('filterGamesByCategory filters accurately and preserves order', () => {
  assert.equal(filterGamesByCategory(GAMES, 'all').length, 4);
  assert.deepEqual(
    filterGamesByCategory(GAMES, 'puzzle').map((g) => g.id),
    ['chill-block-blast']
  );
  assert.deepEqual(
    filterGamesByCategory(GAMES, 'exploration').map((g) => g.id),
    ['pools', 'quiet-rail']
  );
  assert.deepEqual(
    filterGamesByCategory(GAMES, 'journey').map((g) => g.id),
    ['chill-drive']
  );
});

test('findGameById returns matching game or null', () => {
  assert.equal(findGameById(GAMES, 'quiet-rail')?.title, 'Quiet Rail');
  assert.equal(findGameById(GAMES, 'missing'), null);
  assert.equal(findGameById(GAMES, null), null);
});

test('getCountLabel formats singular and plural properly', () => {
  assert.equal(getCountLabel(1), '1 playable game');
  assert.equal(getCountLabel(4), '4 playable games');
  assert.equal(getCountLabel(0), '0 playable games');
});

test('validateIdeaInput rejects empty/short entries and accepts valid calm game pitches', () => {
  const empty = validateIdeaInput('', '');
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.title);
  assert.ok(empty.errors.mood);

  const shortMood = validateIdeaInput('Cloud Boat', 'quiet');
  assert.equal(shortMood.valid, false);
  assert.equal(shortMood.errors.title, undefined);
  assert.ok(shortMood.errors.mood);

  const valid = validateIdeaInput('Cloud Boat', 'Sailing slowly above fog banks at twilight.');
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('toggleBookmarkId adds and removes ids cleanly without mutation', () => {
  const initial = ['night-ferry'];
  const added = toggleBookmarkId(initial, 'rain-balcony');
  assert.deepEqual(added, ['night-ferry', 'rain-balcony']);
  assert.deepEqual(initial, ['night-ferry']);

  const removed = toggleBookmarkId(added, 'night-ferry');
  assert.deepEqual(removed, ['rain-balcony']);
});

test('storage parsers recover cleanly from malformed JSON', () => {
  assert.deepEqual(safeParseStringArray('{broken'), []);
  assert.deepEqual(safeParseStringArray('["a", 123, "b"]'), ['a', 'b']);

  assert.deepEqual(safeParseIdeas('not-json'), []);
  const created = createIdeaSubmission('Star Tram', 'Gliding through quiet night clouds', '2026-12-20T00:00:00.000Z');
  assert.deepEqual(safeParseIdeas(JSON.stringify([created])), [created]);
});
