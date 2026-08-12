import type { Locale } from "../types";

/**
 * English — the base locale. Every key here is the source of truth;
 * `zh.ts` must mirror this structure.
 *
 * Key naming convention:
 *   `<module>.<section>.<item>`  e.g. `settings.general.fontFamily`
 *   `_title` / `_description` suffix for section headers
 *   `common.*` for shared buttons / labels
 */
export const en: Locale = {
  // ── Common shared strings ──────────────────────────────
  "common.ok": "OK",
  "common.cancel": "Cancel",
  "common.save": "Save",
  "common.close": "Close",
  "common.search": "Search",
  "common.delete": "Delete",
  "common.rename": "Rename",
  "common.confirm": "Confirm",
  "common.yes": "Yes",
  "common.no": "No",
  "common.error": "Error",
  "common.loading": "Loading…",
  "common.none": "None",
  "common.auto": "Auto",
  "common.unavailable": "unavailable",

  // ── Language switcher (used in P0) ──────────────────────
  "settings.language.title": "Language",
  "settings.language.description":
    "Interface language. Restart is not required.",

  // ── Settings → General (seed, expanded in P1) ──────────
  "settings.general._title": "General",
  "settings.general._description": "Mode, terminal, and startup.",
  "settings.general.appearance": "Appearance",
  "settings.general.appearanceHint":
    "For theme, background and customization, see the",
  "settings.general.appearanceHintLink": "Themes",
  "settings.general.appearanceHintSuffix": "tab.",
  "settings.general.zoom": "Zoom",
  "settings.general.zoomLevel": "UI zoom level",
  "settings.general.explorer": "Explorer",
  "settings.general.explorer.showHidden": "Show hidden files",
  "settings.general.explorer.showHiddenDesc":
    "Include dot-prefixed files and folders (.env, .gitignore, .config) in the file explorer and search.",
  "settings.general.explorer.gitDecorations": "Git decorations",
  "settings.general.explorer.gitDecorationsDesc":
    "Tint changed files and dim gitignored entries in the file explorer.",
  "settings.general.terminal": "Terminal",
  "settings.general.agents": "Agents",
  "settings.general.startup": "Startup",
};
