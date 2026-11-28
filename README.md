# Vesper Browser

Vesper is a local-first Electron browser for Windows with a graphite-violet interface, persistent tabs, privacy controls, browser-data import, and a focused first-run setup.

## Install

The current Windows artifacts are created locally in `release/`:

- `Vesper Setup 0.3.0.exe` — standard one-click Windows installer.
- `Vesper 0.3.0.exe` — portable build; run it without installing.

The installer is currently unsigned. Windows may show a reputation warning until the project has a code-signing certificate.

## What works today

- Browse ordinary HTTP(S) websites in isolated Electron webviews.
- Website sign-in and persistent cookies in Vesper's local browser session.
- Tabs, tab restore, split view, workspaces, tab reopen, tab mute, and keyboard shortcuts.
- Search with Google, DuckDuckGo, or Brave.
- Bookmarks, bookmark folders, searchable history, and downloads.
- Import bookmarks and recent history from Chrome, Arc, Brave, Edge, or exported bookmarks HTML.
- Local tracker-host blocking, configurable protection levels, and a site-data wipe control.
- Local-only browser state; Vesper's own UI does not load remote fonts, analytics, or telemetry.

## Important privacy scope

Vesper blocks requests to a curated local list of common tracker and advertising hosts. It is not yet a replacement for a large browser's full filter-list engine, extension ecosystem, or anti-fingerprinting system. Website logins stay in Vesper's local browser session; passwords from other browsers are deliberately not imported.

## Development

Prerequisite: Node.js 18 or newer.

```bash
npm install
npm run electron:dev
```

For a production-mode local run:

```bash
npm run electron:start
```

## Verification and releases

```bash
# Type-check, build renderer/main process, and confirm release assets exist
npm run verify

# Build NSIS installer and portable Windows executable
npm run dist:win
```

`dist:win` regenerates the Windows `.ico` file from the versioned Vesper planet asset before packaging, so the installer and executable use Vesper branding.

## Keyboard shortcuts

- `Ctrl+L` — focus the address bar
- `Ctrl+T` — new tab
- `Ctrl+W` — close tab
- `Ctrl+Tab` / `Ctrl+Shift+Tab` — move between tabs
- `Ctrl+\` — toggle split view
- `Ctrl+,` — settings
- `Ctrl+J` — downloads
- `Ctrl+F` — find in page
- `Escape` — close overlays

## Project structure

```text
electron/       Electron main process and safe preload bridge
public/         Static branding assets
scripts/        Release-asset checks and icon generation
src/            React browser UI, state, and internal pages
release/        Generated installer and portable builds (not source controlled)
```

## Remaining release work

- Obtain a Windows code-signing certificate.
- Choose and configure an update server before enabling automatic updates.
- Add a maintained blocker-list source and a test suite covering live-site behavior.
- Consider optional cloud sync and extension support only after their privacy/security design is complete.

## License

MIT. See [LICENSE](LICENSE).
