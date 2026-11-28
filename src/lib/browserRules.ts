import type { Bookmark, BrowserSettings, DownloadItem, HistoryItem } from '../types/browser';

export function resolveNavigation(input: string, engine: BrowserSettings['defaultSearchEngine']): string {
  const trimmed = input.trim();
  if (!trimmed) return 'vesper://newtab';
  if (trimmed.startsWith('vesper://')) return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.includes('.') && !trimmed.includes(' ') && !trimmed.startsWith('//')) return `https://${trimmed}`;
  const query = encodeURIComponent(trimmed);
  if (engine === 'google') return `https://www.google.com/search?q=${query}`;
  if (engine === 'brave') return `https://search.brave.com/search?q=${query}`;
  return `https://duckduckgo.com/?q=${query}`;
}

export function upsertDownload(items: DownloadItem[], next: DownloadItem): DownloadItem[] {
  const existing = items.findIndex(item => item.id === next.id);
  if (existing === -1) return [next, ...items];
  return items.map(item => item.id === next.id ? { ...item, ...next } : item);
}

export function addHistoryEntry(items: HistoryItem[], next: HistoryItem): HistoryItem[] {
  return [next, ...items.filter(item => item.url !== next.url)].slice(0, 2000);
}

export function sanitizeImportedEntries<T extends { url: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter(item => {
    try {
      const url = new URL(item.url);
      if (!['http:', 'https:'].includes(url.protocol) || seen.has(url.href)) return false;
      seen.add(url.href);
      return true;
    } catch {
      return false;
    }
  });
}

export function canSaveBookmark(items: Bookmark[], url: string): boolean {
  return Boolean(url) && !url.startsWith('vesper://') && !items.some(item => item.url === url);
}

export function resetLocalLibrary() {
  return { history: [], bookmarks: [], bookmarkFolders: [], downloads: [] };
}
