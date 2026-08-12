import type { Locale } from "../types";

/**
 * English — the base locale. Every key here is the source of truth;
 * `zh.ts` must mirror this structure.
 *
 * Key naming convention:
 *   `settings.<section>.<item>`        e.g. `settings.general.zoom`
 *   `settings.<section>.<item>Desc`    for descriptions
 *   `common.*`                         for shared buttons / labels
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

  // ── Language switcher ──────────────────────────────────
  "settings.language.title": "Language",
  "settings.language.description":
    "Interface language. Restart is not required.",

  // ── Settings → General ─────────────────────────────────
  "settings.general._title": "General",
  "settings.general._description": "Mode, terminal, and startup.",

  // Appearance
  "settings.general.appearance": "Appearance",
  "settings.general.appearance.system": "System",
  "settings.general.appearance.light": "Light",
  "settings.general.appearance.dark": "Dark",
  "settings.general.appearance.hint":
    "For theme, background and customization, see the",
  "settings.general.appearance.hintLink": "Themes",
  "settings.general.appearance.hintSuffix": "tab.",

  // Zoom
  "settings.general.zoom": "Zoom",
  "settings.general.zoomLevel": "UI zoom level",

  // Explorer
  "settings.general.explorer": "Explorer",
  "settings.general.explorer.showHidden": "Show hidden files",
  "settings.general.explorer.showHiddenDesc":
    "Include dot-prefixed files and folders (.env, .gitignore, .config) in the file explorer and search.",
  "settings.general.explorer.gitDecorations": "Git decorations",
  "settings.general.explorer.gitDecorationsDesc":
    "Tint changed files and dim gitignored entries in the file explorer.",

  // Terminal
  "settings.general.terminal": "Terminal",
  "settings.general.terminal.webgl": "Use WebGL renderer",
  "settings.general.terminal.webglAria": "More info about WebGL renderer",
  "settings.general.terminal.webglTooltip":
    "xterm's WebGL renderer caches glyphs in a GPU texture atlas. On some macOS setups (especially with Nerd Fonts), the atlas corrupts and terminal text becomes unreadable. Turn this off as a fallback — performance dips slightly, but text renders correctly via the DOM renderer.",
  "settings.general.terminal.webglDesc":
    "Hardware-accelerated rendering. Turn off if text shows corruption or blank tiles.",
  "settings.general.terminal.cursorBlinking": "Cursor blinking",
  "settings.general.terminal.cursorBlinkingDesc":
    "Blink the terminal cursor. Off by default for lower idle CPU, matching VS Code and the macOS terminal.",
  "settings.general.terminal.cursorStyle": "Cursor style",
  "settings.general.terminal.cursorStyleDesc": "Shape of the terminal cursor.",
  "settings.general.terminal.cursorStyle.bar": "Bar",
  "settings.general.terminal.cursorStyle.block": "Block",
  "settings.general.terminal.cursorStyle.underline": "Underline",
  "settings.general.terminal.fontFamily": "Font family",
  "settings.general.terminal.fontFamilyDesc":
    'Nerd Font name for icons (e.g. "CaskaydiaCove Nerd Font Mono"). Leave blank to auto-detect.',
  "settings.general.terminal.fontFamilyPlaceholder": "Auto-detect",
  "settings.general.terminal.fontWeight": "Font weight",
  "settings.general.terminal.fontWeightDesc":
    "Thickness of terminal characters",
  "settings.general.terminal.fontWeight.normal": "Normal",
  "settings.general.terminal.fontWeight.medium": "Medium",
  "settings.general.terminal.fontWeight.semiBold": "Semi-Bold",
  "settings.general.terminal.fontWeight.bold": "Bold",
  "settings.general.terminal.shell": "Integrated terminal shell",
  "settings.general.terminal.shellDescUnavailable":
    "Command blocks and directory tracking are unavailable for this shell.",
  "settings.general.terminal.shellDescWsl":
    "Shell for the integrated terminal. WSL spaces use the distro login shell. Existing tabs keep their shell.",
  "settings.general.terminal.shellDescDefault":
    "Shell for new terminal tabs. Existing tabs keep their shell.",
  "settings.general.terminal.workspaceEnv": "Workspace environment",
  "settings.general.terminal.workspaceEnvDesc":
    "Where new spaces run, terminal and AI agent alike: Windows or a WSL distro. Existing spaces keep theirs; switch any from the status bar.",
  "settings.general.terminal.windows": "Windows",
  "settings.general.terminal.letterSpacing": "Letter spacing",
  "settings.general.terminal.letterSpacingDesc":
    "Extra horizontal space between characters (px). Use negative values to tighten Nerd Fonts.",
  "settings.general.terminal.fontSize": "Font size",
  "settings.general.terminal.fontSizeDesc": "Terminal text size.",
  "settings.general.terminal.scrollback": "Scrollback",
  "settings.general.terminal.scrollbackDesc":
    "Lines of history kept per terminal. Higher uses more RAM (~3 KB / line).",
  "settings.general.terminal.linesUnit": "lines",

  // Agents
  "settings.general.agents": "Agents",
  "settings.general.agents.notifications": "Coding agent notifications",
  "settings.general.agents.notificationsDesc":
    "Alert when a coding agent needs your input or finishes. Native notification when Terax is unfocused, in-app otherwise.",

  // Startup
  "settings.general.startup": "Startup",
  "settings.general.startup.launchAtLogin": "Launch at login",
  "settings.general.startup.launchAtLoginDesc":
    "Open Terax automatically when you sign in.",
  "settings.general.startup.restoreWindow": "Restore window position & size",
  "settings.general.startup.restoreWindowDesc":
    "Reopen the main window where you left it. Applies on next launch.",

  // ── Notification test ───────────────────────────────────
  "settings.general.agents.ntfWaiting": "Switch apps...",
  "settings.general.agents.ntfSending": "Sending...",
  "settings.general.agents.ntfRequested": "Requested",
  "settings.general.agents.ntfDenied": "Blocked",
  "settings.general.agents.ntfFailed": "Failed",
  "settings.general.agents.ntfTest": "Test in 2s",
  "settings.general.agents.ntfWaitingDesc": "Switch to another app to verify native delivery",
  "settings.general.agents.ntfRequestedDesc": "The native notification was requested",
  "settings.general.agents.ntfDeniedDesc": "Notifications are disabled by the system",
  "settings.general.agents.ntfFailedDesc": "Terax could not request a native notification",
  "settings.general.agents.ntfTestDesc": "Send a native test notification after two seconds",
  // ── Settings tab labels ───────────────────────────────
  "settings.tabs.general": "General",
  "settings.tabs.editor": "Editor",
  "settings.tabs.themes": "Themes",
  "settings.tabs.shortcuts": "Shortcuts",
  "settings.tabs.models": "Models",
  "settings.tabs.agents": "Agents",
  "settings.tabs.about": "About",

  // ── Settings → About ───────────────────────────────────
  "settings.about._title": "About",
  "settings.about.tagline": "Open-source AI-native terminal emulator",
  "settings.about.build": "Build",
  "settings.about.bundleId": "Bundle ID",
  "settings.about.license": "License",
  "settings.about.sourceCode": "Source code",
  "settings.about.website": "Website",
  "settings.about.viewOnGithub": "View on GitHub",
  "settings.about.reportIssue": "Report an issue",
  "settings.about.checkForUpdates": "Check for updates",
  "settings.about.upToDate": "You're up to date",
  "settings.about.checkFailed": "Check failed — retry",
  "settings.about.checking": "Checking…",
  "settings.about.downloading": "Downloading…",
  "settings.about.restartToInstall": "Restart to install",
  "settings.about.installVersion": "Install v{version}",
  "settings.about.updateVersion": "Update to v{version}",

  // ── Settings → Shortcuts ───────────────────────────────
  "settings.shortcuts._title": "Shortcuts",
  "settings.shortcuts._description": "View and customize keyboard shortcuts.",
  "settings.shortcuts.resetAll": "Reset All",
  "settings.shortcuts.searchPlaceholder": "Search shortcuts...",
  "settings.shortcuts.resetConfirmTitle": "Reset all shortcuts?",
  "settings.shortcuts.resetConfirmDesc":
    "This will revert all your custom keyboard shortcuts to their factory defaults. This action cannot be undone.",
  "settings.shortcuts.unassigned": "Unassigned",
  "settings.shortcuts.resetToDefault": "Reset to default",
  "settings.shortcuts.clearShortcut": "Clear shortcut",
  "settings.shortcuts.recording": "Recording...",
  "settings.shortcuts.escToCancel": "(Esc to cancel)",
};
