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

  // ── 设置 → 智能体 ───────────────────────────────────────
  "settings.agents._title": "智能体",
  "settings.agents._description": "AI 使用的角色和片段。可从输入栏切换智能体。",
  "settings.agents.agentsLabel": "智能体",
  "settings.agents.newAgent": "新建智能体",
  "settings.agents.snippetsLabel": "片段",
  "settings.agents.snippetsHint": "可重复使用的指令，可在任意提示词中通过",
  "settings.agents.snippetsHintHandle": "#handle",
  "settings.agents.snippetsHintSuffix": "插入。",
  "settings.agents.newSnippet": "新建片段",
  "settings.agents.noSnippetsHint": "还没有片段。创建一个并在 AI 输入框中使用",
  "settings.agents.noSnippetsHintHandle": "#handle",
  "settings.agents.noSnippetsHintSuffix": "插入它。",
  "settings.agents.edit": "编辑",
  "settings.agents.delete": "删除",
  "settings.agents.cancel": "取消",
  "settings.agents.save": "保存",
  "settings.agents.builtIn": "内置",
  "settings.agents.active": "已激活",
  "settings.agents.useAgent": "使用",
  "settings.agents.editAgent": "编辑智能体",
  "settings.agents.editSnippet": "编辑片段",
  "settings.agents.icon": "图标",
  "settings.agents.name": "名称",
  "settings.agents.agentNamePlaceholder": "例如：测试工程师",
  "settings.agents.description": "描述",
  "settings.agents.agentDescPlaceholder": "一行文字 — 显示在智能体选择器中",
  "settings.agents.instructions": "指令",
  "settings.agents.instructionsPlaceholder":
    "角色设定与规则。将追加到 Terax 核心系统提示词之后。",
  "settings.agents.handle": "标识符",
  "settings.agents.handlePlaceholder": "review",
  "settings.agents.handleRequired": "必填。",
  "settings.agents.handleInvalid": "仅允许小写字母、数字和连字符。",
  "settings.agents.handleInUse": "已被使用。",
  "settings.agents.snippetNamePlaceholder": "例如：合并前审查清单",
  "settings.agents.snippetDescPlaceholder": "一行文字 — 显示在 # 选择器中",
  "settings.agents.content": "内容",
  "settings.agents.contentPlaceholder":
    "使用 #handle 时，将以 <snippet> 块的形式插入提示词中。",
  "settings.agents.customInstructions": "自定义指令",
  "settings.agents.customInstructionsPlaceholder":
    "例如：始终以简洁的要点回复。优先使用 pnpm 而非 npm。我的设备是 M 系列 Mac。",

  // ── 设置 → 编辑器 ───────────────────────────────────────
  "settings.editor._title": "编辑器",
  "settings.editor._titleDesc": "编辑行为、保存和语言服务器。",
  "settings.editor.appearanceLabel": "外观",
  "settings.editor.fontSize": "字号",
  "settings.editor.fontSizeDesc": "代码编辑器的文字大小。",
  "settings.editor.editingLabel": "编辑",
  "settings.editor.vimMode": "Vim 模式",
  "settings.editor.vimModeDesc": "在代码编辑器中启用 Vim 键位绑定。",
  "settings.editor.wordWrap": "自动换行",
  "settings.editor.wordWrapDesc": "长行自动换行，而不是水平滚动。",
  "settings.editor.savingLabel": "保存",
  "settings.editor.autoSave": "自动保存",
  "settings.editor.autoSaveDesc": "检测到更改后延迟一段时间自动保存文件。",
  "settings.editor.autoSaveDelay": "自动保存延迟",
  "settings.editor.autoSaveDelayDesc": "未保存的更改在多少时间后自动保存。",
  "settings.editor.formatOnSave": "保存时格式化",
  "settings.editor.formatOnSaveDesc":
    "在显式保存（Cmd+S / :w）时使用下方格式化工具格式化文件。",
  "settings.editor.formatter": "格式化工具",
  "settings.editor.formatterDesc":
    "语言服务器在写入前格式化缓冲区；外部工具在保存的文件上从你的 PATH 中运行。",
  "settings.editor.customCommand": "自定义命令",
  "settings.editor.customCommandDesc":
    "在保存的文件上运行；{file} 会被替换为带引号的路径（省略时自动追加）。",
  "settings.editor.languageOverrides": "语言覆盖",
  "settings.editor.languageOverridesDesc":
    "为特定语言使用不同的格式化工具（例如 Python 用 Ruff）。",
  "settings.editor.addOverride": "添加覆盖",
  "settings.editor.removeOverride": "移除覆盖",

  // ── 设置 → 主题 ─────────────────────────────────────────
  "settings.themes._title": "主题",
  "settings.themes._description": "主题、背景图片和自定义。",
  "settings.themes.theme": "主题",
  "settings.themes.create": "创建",
  "settings.themes.importTheme": "导入 .terax-theme",
  "settings.themes.editThemeAria": "编辑 {name}",
  "settings.themes.removeThemeAria": "移除 {name}",
  "settings.themes.editorTheme": "编辑器主题",
  "settings.themes.editorThemeDesc":
    "代码编辑器的语法高亮颜色。自动跟随应用主题。",
  "settings.themes.editorThemeAuto": "自动（匹配应用主题）",
  "settings.themes.background": "背景",
  "settings.themes.remove": "移除",
  "settings.themes.replaceImage": "替换图片",
  "settings.themes.chooseImage": "选择图片",
  "settings.themes.opacity": "不透明度",
  "settings.themes.blur": "模糊",
  "settings.themes.dropImageHint":
    "拖放图片到此处或选择一个。本地存储；设置前不影响默认外观。",
  "settings.themes.failedToRead": "读取失败",
  "settings.themes.notAnImage": "不是图片",
  "settings.themes.failedToImportImage": "导入图片失败",

  // ── 设置 → 模型 ─────────────────────────────────────────
  "settings.models._title": "模型",
  "settings.models._description":
    "连接你使用的服务商。密钥保存在系统钥匙串中，仅供 Terax 使用。",
  "settings.models.noProviders": "尚未连接任何服务商。",
  "settings.models.noProvidersHint":
    "点击「添加服务商」来连接云端或本地模型源。",
  "settings.models.providers": "服务商",
  "settings.models.defaults": "默认设置",
  "settings.models.chatModel": "聊天模型",
  "settings.models.autocomplete": "自动补全",
  "settings.models.trigger": "触发方式",
  "settings.models.triggerAuto": "自动（输入时触发）",
  "settings.models.triggerManual": "手动（{shortcut}）",
  "settings.models.shortcut": "快捷键",
  "settings.models.notConnected": "未连接",
  "settings.models.providerNotConnected": "{provider} 未连接 —— 请在下方添加。",
  "settings.models.addProvider": "添加服务商",
  "settings.models.cloud": "云端",
  "settings.models.localCustom": "本地和自定义",
  "settings.models.openaiCompatible": "OpenAI 兼容",
  "settings.models.connected": "已连接",
  "settings.models.docs": "文档",
  "settings.models.test": "测试",
  "settings.models.removeProvider": "移除服务商",
  "settings.models.removeKey": "移除密钥",
  "settings.models.removeEndpoint": "移除端点",
  "settings.models.testing": "测试中…",
  "settings.models.reachable": "可达 —— 服务器已响应。",
  "settings.models.notReachable": "无法连接到服务器。",
  "settings.models.baseUrl": "基础 URL",
  "settings.models.modelId": "模型 ID",
  "settings.models.context": "上下文",
  "settings.models.tokens": "token",
  "settings.models.apiKey": "API 密钥",
  "settings.models.apiKeyPlaceholder": "可选 —— 无需认证的端点可留空",
  "settings.models.name": "名称",
  "settings.models.namePlaceholder": "我的端点",
  "settings.models.lmstudioDesc":
    "通过 LM Studio 的 HTTP 服务器运行 GGUF 模型（开发者选项卡 → 启用）。",
  "settings.models.lmstudioHint":
    "LM Studio 中加载的模型 ID —— 见服务器的 /v1/models 页面。",
  "settings.models.mlxDesc":
    "通过 mlx_lm.server 在 Apple 芯片上推理（pip install mlx-lm）。",
  "settings.models.mlxHint":
    "你启动 mlx_lm.server 时使用的 Hugging Face 仓库路径。",
  "settings.models.ollamaDesc":
    "通过 Ollama 内置的 OpenAI 兼容 API 使用本地模型。",
  "settings.models.ollamaHint": "来自 ollama list / ollama pull 的模型名称。",
  "settings.models.compatDesc":
    "任何 OpenAI 兼容端点 —— vLLM、Z.AI、Fireworks 等。",
  "settings.models.openrouterDesc":
    "OpenRouter 上的任何模型 —— 输入完整的服务商/模型 ID。",
  "settings.models.openrouterHint": "在 openrouter.ai/models 浏览 ID。",
  "settings.models.voiceInput": "语音输入",
  "settings.models.provider": "服务商",
  "settings.models.model": "模型",
  "settings.models.sttOpenaiDesc":
    "使用你的 OpenAI 官方 API 密钥和 Whisper 模型进行转录。",
  "settings.models.sttGroqDesc":
    "使用你的 Groq 官方 API 密钥和 Groq 的 Whisper 端点进行转录。",
  "settings.models.sttWhispercppDesc":
    "连接到本地 Whisper.cpp 服务器，实现完全离线的转录。",

  // ── 设置 → LSP 语言服务器 ──────────────────────────────
  "settings.lsp.installTitle": "安装 {name} 语言服务器",
  "settings.lsp.installNotFoundPrefix": "Terax 未找到",
  "settings.lsp.installNotFoundSuffix":
    "，请安装后重新检测以启用此语言服务器。",
  "settings.lsp.copyInstallCommand": "复制安装命令",
  "settings.lsp.installManually":
    "请手动安装此自定义服务器，并确保其命令在 PATH 中可用。",
  "settings.lsp.stillNotFound":
    "仍未找到。请完成安装并确保命令在 PATH 中可用。",
  "settings.lsp.documentation": "文档",
  "settings.lsp.checking": "检测中…",
  "settings.lsp.checkAgain": "重新检测",
  "settings.lsp.languageServers": "语言服务器",
  "settings.lsp.statusChecking": "检测中…",
  "settings.lsp.statusNotFound": "PATH 中未找到",
  "settings.lsp.detectAgain": "重新检测",
  "settings.lsp.removeServer": "移除服务器",
  "settings.lsp.disableServer": "禁用 {name} 语言服务器",
  "settings.lsp.enableServer": "启用 {name} 语言服务器",
  "settings.lsp.addCustomServer": "添加自定义服务器",
  "settings.lsp.customLanguageServer": "自定义语言服务器",
  "settings.lsp.fieldName": "名称",
  "settings.lsp.fieldCommand": "命令",
  "settings.lsp.fieldArguments": "参数",
  "settings.lsp.fieldExtensions": "文件扩展名",
  "settings.lsp.fieldLanguageId": "LSP 语言 ID",
  "settings.lsp.fieldRootMarkers": "根标记",
  "settings.lsp.addServer": "添加服务器",

  // ── 设置 → 服务商密钥 ───────────────────────────────────
  "settings.providers.enterApiKey": "请输入您的 API 密钥。",
  "settings.providers.keyPrefixError": "{label} 密钥以「{prefix}」开头。",
  "settings.providers.saveFailed": "保存失败：{error}",
  "settings.providers.connected": "已连接",
  "settings.providers.getKey": "获取密钥",
  "settings.providers.removeProvider": "移除服务商",
  "settings.providers.pasteApiKey": "粘贴 API 密钥",
  "settings.providers.hideKey": "隐藏密钥",
  "settings.providers.showKey": "显示密钥",
  "settings.providers.save": "保存",
  "settings.providers.replace": "替换",
  "settings.providers.remove": "移除",
};
