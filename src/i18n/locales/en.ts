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

  // ── Settings → Agents ───────────────────────────────────
  "settings.agents._title": "Agents",
  "settings.agents._description":
    "Personas and snippets the AI uses. Switch agents from the input bar.",
  "settings.agents.agentsLabel": "Agents",
  "settings.agents.newAgent": "New agent",
  "settings.agents.snippetsLabel": "Snippets",
  "settings.agents.snippetsHint":
    "Reusable instructions you can drop into any prompt with",
  "settings.agents.snippetsHintHandle": "#handle",
  "settings.agents.snippetsHintSuffix": ".",
  "settings.agents.newSnippet": "New snippet",
  "settings.agents.noSnippetsHint":
    "No snippets yet. Create one and insert it with",
  "settings.agents.noSnippetsHintHandle": "#handle",
  "settings.agents.noSnippetsHintSuffix": "in the AI input.",
  "settings.agents.edit": "Edit",
  "settings.agents.delete": "Delete",
  "settings.agents.cancel": "Cancel",
  "settings.agents.save": "Save",
  "settings.agents.builtIn": "Built-in",
  "settings.agents.active": "Active",
  "settings.agents.useAgent": "Use agent",
  "settings.agents.editAgent": "Edit agent",
  "settings.agents.editSnippet": "Edit snippet",
  "settings.agents.icon": "Icon",
  "settings.agents.name": "Name",
  "settings.agents.agentNamePlaceholder": "e.g. Test Engineer",
  "settings.agents.description": "Description",
  "settings.agents.agentDescPlaceholder":
    "One line — shown in the agent picker",
  "settings.agents.instructions": "Instructions",
  "settings.agents.instructionsPlaceholder":
    "Persona & rules. Appended to Terax's core system prompt.",
  "settings.agents.handle": "Handle",
  "settings.agents.handlePlaceholder": "review",
  "settings.agents.handleRequired": "Required.",
  "settings.agents.handleInvalid":
    "Lowercase letters, digits, and dashes only.",
  "settings.agents.handleInUse": "Already in use.",
  "settings.agents.snippetNamePlaceholder": "e.g. Pre-merge review checklist",
  "settings.agents.snippetDescPlaceholder": "One line — shown in the # picker",
  "settings.agents.content": "Content",
  "settings.agents.contentPlaceholder":
    "Inserted into the prompt as a <snippet> block when you use #handle.",
  "settings.agents.customInstructions": "Custom instructions",
  "settings.agents.customInstructionsPlaceholder":
    "e.g. Always reply in concise bullet points. Prefer pnpm over npm. My machine is an M-series Mac.",

  // ── Settings → Editor ───────────────────────────────────
  "settings.editor._title": "Editor",
  "settings.editor._titleDesc":
    "Editing behavior, saving, and language servers.",
  "settings.editor.appearanceLabel": "Appearance",
  "settings.editor.fontSize": "Font size",
  "settings.editor.fontSizeDesc": "Code editor text size.",
  "settings.editor.editingLabel": "Editing",
  "settings.editor.vimMode": "Vim mode",
  "settings.editor.vimModeDesc": "Enable Vim keybindings in the code editor.",
  "settings.editor.wordWrap": "Word wrap",
  "settings.editor.wordWrapDesc":
    "Wrap long lines instead of scrolling horizontally.",
  "settings.editor.savingLabel": "Saving",
  "settings.editor.autoSave": "Auto save",
  "settings.editor.autoSaveDesc":
    "Automatically save files after a delay when changes are detected.",
  "settings.editor.autoSaveDelay": "Auto save delay",
  "settings.editor.autoSaveDelayDesc":
    "Delay before unsaved changes are saved automatically.",
  "settings.editor.formatOnSave": "Format on save",
  "settings.editor.formatOnSaveDesc":
    "Format the file on explicit save (Cmd+S / :w) with the formatter below.",
  "settings.editor.formatter": "Formatter",
  "settings.editor.formatterDesc":
    "Language server formats the buffer before writing; external tools run on the saved file from your PATH.",
  "settings.editor.customCommand": "Custom command",
  "settings.editor.customCommandDesc":
    "Runs on the saved file; {file} is replaced with the quoted path (appended when omitted).",
  "settings.editor.languageOverrides": "Language overrides",
  "settings.editor.languageOverridesDesc":
    "Use a different formatter for specific languages (e.g. Ruff for Python).",
  "settings.editor.addOverride": "Add override",
  "settings.editor.removeOverride": "Remove override",

  // ── Settings → Themes ───────────────────────────────────
  "settings.themes._title": "Themes",
  "settings.themes._description": "Theme, background image, and customization.",
  "settings.themes.theme": "Theme",
  "settings.themes.create": "Create",
  "settings.themes.importTheme": "Import .terax-theme",
  "settings.themes.editThemeAria": "Edit {name}",
  "settings.themes.removeThemeAria": "Remove {name}",
  "settings.themes.editorTheme": "Editor theme",
  "settings.themes.editorThemeDesc":
    "Syntax colors for the code editor. Auto follows the app theme.",
  "settings.themes.editorThemeAuto": "Auto (match app theme)",
  "settings.themes.background": "Background",
  "settings.themes.remove": "Remove",
  "settings.themes.replaceImage": "Replace image",
  "settings.themes.chooseImage": "Choose image",
  "settings.themes.opacity": "Opacity",
  "settings.themes.blur": "Blur",
  "settings.themes.dropImageHint":
    "Drop an image here or pick one. Stored locally; doesn't affect the default look until set.",
  "settings.themes.failedToRead": "failed to read",
  "settings.themes.notAnImage": "not an image",
  "settings.themes.failedToImportImage": "failed to import image",

  // ── Settings → Models ───────────────────────────────────
  "settings.models._title": "Models",
  "settings.models._description":
    "Connect the providers you use. Keys live in your OS keychain and are used only by Terax.",
  "settings.models.noProviders": "No providers connected yet.",
  "settings.models.noProvidersHint":
    'Click "Add provider" to connect a cloud or local model source.',
  "settings.models.providers": "Providers",
  "settings.models.defaults": "Defaults",
  "settings.models.chatModel": "Chat model",
  "settings.models.autocomplete": "Autocomplete",
  "settings.models.trigger": "Trigger",
  "settings.models.triggerAuto": "Automatic (as you type)",
  "settings.models.triggerManual": "Manual ({shortcut})",
  "settings.models.shortcut": "shortcut",
  "settings.models.notConnected": "not connected",
  "settings.models.providerNotConnected":
    "{provider} isn't connected — add it below.",
  "settings.models.addProvider": "Add provider",
  "settings.models.cloud": "Cloud",
  "settings.models.localCustom": "Local & custom",
  "settings.models.openaiCompatible": "OpenAI Compatible",
  "settings.models.connected": "Connected",
  "settings.models.docs": "Docs",
  "settings.models.test": "Test",
  "settings.models.removeProvider": "Remove provider",
  "settings.models.removeKey": "Remove key",
  "settings.models.removeEndpoint": "Remove endpoint",
  "settings.models.testing": "Testing…",
  "settings.models.reachable": "Reachable — server responded.",
  "settings.models.notReachable": "Could not reach the server.",
  "settings.models.baseUrl": "Base URL",
  "settings.models.modelId": "Model ID",
  "settings.models.context": "Context",
  "settings.models.tokens": "tokens",
  "settings.models.apiKey": "API key",
  "settings.models.apiKeyPlaceholder":
    "Optional — leave empty for unauthenticated endpoints",
  "settings.models.name": "Name",
  "settings.models.namePlaceholder": "My endpoint",
  "settings.models.lmstudioDesc":
    "Run GGUF models via LM Studio's HTTP server (Developer tab → enable).",
  "settings.models.lmstudioHint":
    "The model id loaded in LM Studio — see the server's /v1/models page.",
  "settings.models.mlxDesc":
    "Apple-silicon inference via mlx_lm.server (pip install mlx-lm).",
  "settings.models.mlxHint":
    "The Hugging Face repo path you launched mlx_lm.server with.",
  "settings.models.ollamaDesc":
    "Local models via Ollama's built-in OpenAI-compatible API.",
  "settings.models.ollamaHint":
    "The model name from ollama list / ollama pull.",
  "settings.models.compatDesc":
    "Any OpenAI-compatible endpoint — vLLM, Z.AI, Fireworks, etc.",
  "settings.models.openrouterDesc":
    "Any model on OpenRouter — type its full provider/model id.",
  "settings.models.openrouterHint": "Browse ids at openrouter.ai/models.",
  "settings.models.voiceInput": "Voice input",
  "settings.models.provider": "Provider",
  "settings.models.model": "Model",
  "settings.models.sttOpenaiDesc":
    "Uses your official OpenAI API key and the Whisper model for transcription.",
  "settings.models.sttGroqDesc":
    "Uses your official Groq API key and Groq's Whisper endpoint for transcription.",
  "settings.models.sttWhispercppDesc":
    "Connects to a local Whisper.cpp server for fully offline transcription.",

  // ── Settings → LSP ──────────────────────────────────────
  "settings.lsp.installTitle": "Install {name} language server",
  "settings.lsp.installNotFoundPrefix": "Terax could not find",
  "settings.lsp.installNotFoundSuffix":
    "on your PATH. Install it, then check again to enable this language server.",
  "settings.lsp.copyInstallCommand": "Copy install command",
  "settings.lsp.installManually":
    "Install this custom server manually and make sure its command is available on PATH.",
  "settings.lsp.stillNotFound":
    "Still not found. Finish the installation and make sure the command is available on PATH.",
  "settings.lsp.documentation": "Documentation",
  "settings.lsp.checking": "Checking...",
  "settings.lsp.checkAgain": "Check again",
  "settings.lsp.languageServers": "Language servers",
  "settings.lsp.statusChecking": "checking...",
  "settings.lsp.statusNotFound": "not found on PATH",
  "settings.lsp.detectAgain": "Detect again",
  "settings.lsp.removeServer": "Remove server",
  "settings.lsp.disableServer": "Disable {name} language server",
  "settings.lsp.enableServer": "Enable {name} language server",
  "settings.lsp.addCustomServer": "Add custom server",
  "settings.lsp.customLanguageServer": "Custom language server",
  "settings.lsp.fieldName": "Name",
  "settings.lsp.fieldCommand": "Command",
  "settings.lsp.fieldArguments": "Arguments",
  "settings.lsp.fieldExtensions": "File extensions",
  "settings.lsp.fieldLanguageId": "LSP language id",
  "settings.lsp.fieldRootMarkers": "Root markers",
  "settings.lsp.addServer": "Add server",

  // ── Settings → Providers ────────────────────────────────
  "settings.providers.enterApiKey": "Enter your API key.",
  "settings.providers.keyPrefixError": '{label} keys start with "{prefix}".',
  "settings.providers.saveFailed": "Failed to save: {error}",
  "settings.providers.connected": "Connected",
  "settings.providers.getKey": "Get key",
  "settings.providers.removeProvider": "Remove provider",
  "settings.providers.pasteApiKey": "Paste API key",
  "settings.providers.hideKey": "Hide key",
  "settings.providers.showKey": "Show key",
  "settings.providers.save": "Save",
  "settings.providers.replace": "Replace",
  "settings.providers.remove": "Remove",
};
