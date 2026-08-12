import type { Locale } from "../types";

/**
 * Simplified Chinese (简体中文).
 * Must mirror every key in `en.ts`.
 */
export const zh: Locale = {
  // ── 通用 ────────────────────────────────────────────────
  "common.ok": "确定",
  "common.cancel": "取消",
  "common.save": "保存",
  "common.close": "关闭",
  "common.search": "搜索",
  "common.delete": "删除",
  "common.rename": "重命名",
  "common.confirm": "确认",
  "common.yes": "是",
  "common.no": "否",
  "common.error": "错误",
  "common.loading": "加载中…",
  "common.none": "无",
  "common.auto": "自动",
  "common.unavailable": "不可用",

  // ── 语言切换 ────────────────────────────────────────────
  "settings.language.title": "语言",
  "settings.language.description": "界面语言。切换后即时生效，无需重启。",

  // ── 设置 → 通用 ─────────────────────────────────────────
  "settings.general._title": "通用",
  "settings.general._description": "外观、终端与启动。",

  // 外观
  "settings.general.appearance": "外观",
  "settings.general.appearance.system": "跟随系统",
  "settings.general.appearance.light": "浅色",
  "settings.general.appearance.dark": "深色",
  "settings.general.appearance.hint": "如需主题、背景和自定义，请查看",
  "settings.general.appearance.hintLink": "主题",
  "settings.general.appearance.hintSuffix": "标签页。",

  // 缩放
  "settings.general.zoom": "缩放",
  "settings.general.zoomLevel": "界面缩放级别",

  // 文件浏览器
  "settings.general.explorer": "文件浏览器",
  "settings.general.explorer.showHidden": "显示隐藏文件",
  "settings.general.explorer.showHiddenDesc":
    "在文件浏览器和搜索中包含以点开头的文件和文件夹（.env、.gitignore、.config）。",
  "settings.general.explorer.gitDecorations": "Git 标记",
  "settings.general.explorer.gitDecorationsDesc":
    "在文件浏览器中为已修改的文件着色，并淡化被 gitignore 的条目。",

  // 终端
  "settings.general.terminal": "终端",
  "settings.general.terminal.webgl": "使用 WebGL 渲染器",
  "settings.general.terminal.webglAria": "关于 WebGL 渲染器的更多信息",
  "settings.general.terminal.webglTooltip":
    "xterm 的 WebGL 渲染器将字形缓存到 GPU 纹理图集中。在某些 macOS 环境下（尤其是使用 Nerd Fonts 时），纹理图集可能损坏，导致终端文字无法辨认。遇到此问题可关闭此选项作为备选方案——性能略有下降，但文字可通过 DOM 渲染器正确显示。",
  "settings.general.terminal.webglDesc":
    "硬件加速渲染。如果文字出现损坏或空白图块，请关闭此选项。",
  "settings.general.terminal.cursorBlinking": "光标闪烁",
  "settings.general.terminal.cursorBlinkingDesc":
    "终端光标闪烁。默认关闭以降低空闲 CPU 占用，与 VS Code 和 macOS 终端保持一致。",
  "settings.general.terminal.cursorStyle": "光标样式",
  "settings.general.terminal.cursorStyleDesc": "终端光标的形状。",
  "settings.general.terminal.cursorStyle.bar": "竖线",
  "settings.general.terminal.cursorStyle.block": "方块",
  "settings.general.terminal.cursorStyle.underline": "下划线",
  "settings.general.terminal.fontFamily": "字体族",
  "settings.general.terminal.fontFamilyDesc":
    '用于图标的 Nerd Font 名称（例如 "CaskaydiaCove Nerd Font Mono"）。留空则自动检测。',
  "settings.general.terminal.fontFamilyPlaceholder": "自动检测",
  "settings.general.terminal.fontWeight": "字体粗细",
  "settings.general.terminal.fontWeightDesc": "终端字符的粗细程度",
  "settings.general.terminal.fontWeight.normal": "常规",
  "settings.general.terminal.fontWeight.medium": "中等",
  "settings.general.terminal.fontWeight.semiBold": "半粗",
  "settings.general.terminal.fontWeight.bold": "粗体",
  "settings.general.terminal.shell": "集成终端 Shell",
  "settings.general.terminal.shellDescUnavailable":
    "此 Shell 不支持命令块和目录跟踪功能。",
  "settings.general.terminal.shellDescWsl":
    "集成终端使用的 Shell。WSL 空间使用发行版的登录 Shell。已打开的标签页保持其当前 Shell。",
  "settings.general.terminal.shellDescDefault":
    "新终端标签页使用的 Shell。已打开的标签页保持其当前 Shell。",
  "settings.general.terminal.workspaceEnv": "工作区环境",
  "settings.general.terminal.workspaceEnvDesc":
    "新空间的运行环境，终端和 AI 智能体共用：Windows 或某个 WSL 发行版。现有空间保持原样；可在状态栏切换。",
  "settings.general.terminal.windows": "Windows",
  "settings.general.terminal.letterSpacing": "字符间距",
  "settings.general.terminal.letterSpacingDesc":
    "字符之间的额外水平间距（像素）。使用负值可收紧 Nerd Fonts。",
  "settings.general.terminal.fontSize": "字体大小",
  "settings.general.terminal.fontSizeDesc": "终端文字的大小。",
  "settings.general.terminal.scrollback": "回滚缓冲",
  "settings.general.terminal.scrollbackDesc":
    "每个终端保留的历史行数。值越大占用内存越多（约 3 KB/行）。",
  "settings.general.terminal.linesUnit": "行",

  // 智能体
  "settings.general.agents": "智能体",
  "settings.general.agents.notifications": "编程智能体通知",
  "settings.general.agents.notificationsDesc":
    "当终端中运行的 Claude Code 或 Codex 需要你的输入或完成任务时发出提醒。Terax 未聚焦时显示桌面通知，否则显示应用内通知。",

  // 启动
  "settings.general.startup": "启动",
  "settings.general.startup.launchAtLogin": "登录时启动",
  "settings.general.startup.launchAtLoginDesc": "登录系统时自动打开 Terax。",
  "settings.general.startup.restoreWindow": "恢复窗口位置和大小",
  "settings.general.startup.restoreWindowDesc":
    "在之前离开的位置重新打开主窗口。下次启动时生效。",

  // ── 通知测试 ─────────────────────────────────────────────
  "settings.general.agents.ntfWaiting": "切换应用...",
  "settings.general.agents.ntfSending": "发送中...",
  "settings.general.agents.ntfRequested": "已请求",
  "settings.general.agents.ntfDenied": "已阻止",
  "settings.general.agents.ntfFailed": "失败",
  "settings.general.agents.ntfTest": "2秒后测试",
  "settings.general.agents.ntfWaitingDesc": "切换到其他应用以验证原生通知投递",
  "settings.general.agents.ntfRequestedDesc": "已请求原生通知",
  "settings.general.agents.ntfDeniedDesc": "系统已禁用通知",
  "settings.general.agents.ntfFailedDesc": "Terax 无法请求原生通知",
  "settings.general.agents.ntfTestDesc": "两秒后发送原生测试通知",
  // ── 设置标签页 ──────────────────────────────────────────
  "settings.tabs.general": "通用",
  "settings.tabs.editor": "编辑器",
  "settings.tabs.themes": "主题",
  "settings.tabs.shortcuts": "快捷键",
  "settings.tabs.models": "模型",
  "settings.tabs.agents": "智能体",
  "settings.tabs.about": "关于",

  // ── 设置 → 关于 ─────────────────────────────────────────
  "settings.about._title": "关于",
  "settings.about.tagline": "开源 AI 原生终端模拟器",
  "settings.about.build": "构建",
  "settings.about.bundleId": "包标识符",
  "settings.about.license": "许可证",
  "settings.about.sourceCode": "源代码",
  "settings.about.website": "网站",
  "settings.about.viewOnGithub": "在 GitHub 上查看",
  "settings.about.reportIssue": "报告问题",
  "settings.about.checkForUpdates": "检查更新",
  "settings.about.upToDate": "已是最新版本",
  "settings.about.checkFailed": "检查失败 — 重试",
  "settings.about.checking": "检查中…",
  "settings.about.downloading": "下载中…",
  "settings.about.restartToInstall": "重启以安装",
  "settings.about.installVersion": "安装 v{version}",
  "settings.about.updateVersion": "更新到 v{version}",

  // ── 设置 → 快捷键 ───────────────────────────────────────
  "settings.shortcuts._title": "快捷键",
  "settings.shortcuts._description": "查看和自定义键盘快捷键。",
  "settings.shortcuts.resetAll": "全部重置",
  "settings.shortcuts.searchPlaceholder": "搜索快捷键...",
  "settings.shortcuts.resetConfirmTitle": "重置所有快捷键？",
  "settings.shortcuts.resetConfirmDesc":
    "这将把所有自定义键盘快捷键恢复为默认值。此操作无法撤销。",
  "settings.shortcuts.unassigned": "未分配",
  "settings.shortcuts.resetToDefault": "重置为默认",
  "settings.shortcuts.clearShortcut": "清除快捷键",
  "settings.shortcuts.recording": "录制中...",
  "settings.shortcuts.escToCancel": "（按 Esc 取消）",
};
