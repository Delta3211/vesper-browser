import test from 'node:test';
import assert from 'node:assert/strict';
import { addHistoryEntry, canSaveBookmark, resolveNavigation, resetLocalLibrary, sanitizeImportedEntries, upsertDownload } from '../src/lib/browserRules';

test('navigation resolves URLs and configured search engines', () => {
  assert.equal(resolveNavigation('vesper://history', 'google'), 'vesper://history');
  assert.equal(resolveNavigation('example.com', 'google'), 'https://example.com');
  assert.equal(resolveNavigation('private browsing', 'duckduckgo'), 'https://duckduckgo.com/?q=private%20browsing');
  assert.equal(resolveNavigation('vesper browser', 'brave'), 'https://search.brave.com/search?q=vesper%20browser');
});

test('imports retain only unique http(s) entries', () => {
  const imported = sanitizeImportedEntries([
    { url: 'https://example.com', title: 'Example' },
    { url: 'https://example.com', title: 'Duplicate' },
    { url: 'file:///C:/secret', title: 'Unsafe' },
    { url: 'not a url', title: 'Broken' },
  ]);
  assert.deepEqual(imported, [{ url: 'https://example.com', title: 'Example' }]);
});

test('download events update an existing download instead of duplicating it', () => {
  const base = { id: 'download-1', fileName: 'vesper.exe', url: 'https://example.com/vesper.exe', totalBytes: 100, receivedBytes: 0, state: 'progressing' as const, savePath: 'C:/Downloads/vesper.exe', startTime: 1 };
  const updated = upsertDownload([base], { ...base, receivedBytes: 100, state: 'completed', completedAt: 2 });
  assert.equal(updated.length, 1);
  assert.equal(updated[0].state, 'completed');
  assert.equal(updated[0].receivedBytes, 100);
});

test('history is deduplicated by URL and reset clears the local library', () => {
  const history = addHistoryEntry([{ id: 'old', url: 'https://example.com', title: 'Old', visitedAt: 1 }], { id: 'new', url: 'https://example.com', title: 'New', visitedAt: 2 });
  assert.deepEqual(history, [{ id: 'new', url: 'https://example.com', title: 'New', visitedAt: 2 }]);
  assert.deepEqual(resetLocalLibrary(), { history: [], bookmarks: [], bookmarkFolders: [], downloads: [] });
});

test('bookmarks reject internal pages and duplicate URLs', () => {
  const bookmarks = [{ id: 'bookmark-1', title: 'Example', url: 'https://example.com', createdAt: 1 }];
  assert.equal(canSaveBookmark(bookmarks, 'https://example.com'), false);
  assert.equal(canSaveBookmark(bookmarks, 'vesper://history'), false);
  assert.equal(canSaveBookmark(bookmarks, 'https://vesper.app'), true);
});
