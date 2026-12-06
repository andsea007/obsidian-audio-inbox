import { moment } from "obsidian";

// ==================== I18N ====================
// All user-visible strings live here. Filename prefixes (备忘-/待办-) and the
// internal 待办-clean.txt are intentionally NOT localized: they are a stable
// on-disk data convention shared with existing vaults and iOS Shortcuts.

export type Lang = "auto" | "zh" | "en";
export type ResolvedLang = "zh" | "en";
export type Strings = Record<string, string>;

const ZH: Strings = {
	"ribbon.record": "语音笔记 — 开始录音",
	"cmd.record": "开始语音笔记（录音）",
	"cmd.process": "处理录音文件夹",
	"cmd.clearTodos": "标记已同步的待办为完成",

	"modal.title": "🎤 语音笔记",
	"modal.recording": "录音中，请说话...",
	"modal.noLimit": "（不限时长）",
	"modal.warnDefault": "💡 默认上限 {0}；请保持 Obsidian 在前台，手机锁屏可能中断录音",
	"modal.stop": "⏹ 停止录音",
	"modal.micDeniedTitle": "❌ 无法访问麦克风",
	"modal.micDeniedBody": "请在系统设置中允许 Obsidian 使用麦克风权限，然后重试。",
	"modal.micDeniedAlt": "💡 或者用 Obsidian 内置录音功能录制，保存到「录音」文件夹，再用 Ctrl+P「处理录音文件夹」功能。",
	"modal.close": "关闭",
	"modal.startFail": "录音器启动失败，请检查设备的音频录制支持情况",
	"modal.limitAuto": "⏰ 已达最长录音时长，自动结束录音",
	"modal.overSuggested": "⚠️ 已超过建议录音时长，请尽快手动停止",
	"modal.secAuto": "⚠️ {0} 秒后自动结束录音",
	"modal.secSuggested": "⚠️ {0} 秒后到达建议时长，请准备结束",
	"modal.autoStopped": "⏰ 已达最长录音时长，已自动结束录音",

	"notice.busy": "⏳ 正在处理中...",
	"notice.needBothKeys": "⚠️ 请先分别填写语音转写与 AI 总结服务的 API Key",
	"notice.needApiKey": "⚠️ 请先配置 API Key",
	"notice.cancelled": "录音已取消",
	"status.savingAudio": "📁 保存录音...",
	"err.interrupted": "录音设备意外中断，已保存已录部分到 {0}；请检查麦克风和应用前台状态",
	"status.transcribing": "🎧 语音转文字中，长录音可能需要几分钟...",
	"status.noResult": "⚠️ 无结果",
	"notice.noSpeech": "⚠️ 未识别到语音\n📁 {0}\n💡 打开 Obsidian 开发者工具 (Ctrl+Shift+I) 查看 Console 日志，或检查 API Key 是否正确",
	"status.summarizing": "📝 AI 总结...",
	"status.done": "✅ 完成",
	"status.failed": "❌ 失败",
	"type.memo": "💭 备忘录",
	"type.reminder": "📌 提醒事项",
	"type.mixed": "🔀 混合",
	"type.note": "📝 语音笔记",
	"notice.generated": "✅ {0}已生成",
	"notice.folderMissing": "📂 文件夹「{0}」不存在\n💡 用 Obsidian 内置录音功能录一段试试",
	"notice.noAudio": "📭 没有待处理的音频文件",
	"err.noContent": "未识别到内容",
	"err.aiNoContent": "AI 未生成可保存的笔记，原录音已保留",
	"notice.okCount": "✅ {0} 成功",
	"notice.failCount": ", {0} 失败",
	"notice.allFailed": "❌ 全部失败",
	"err.memoSaveFail": "❌ 备忘录保存失败: {0}",
	"notice.markedTodos": "✅ 已标记 {0} 个待办文件为完成",
	"notice.error": "❌ {0}",
	"notice.itemFailed": "❌ {0}: {1}",

	"err.sttTooLarge": "录音超过语音识别服务的文件大小限制，请缩短录音或更换服务商",
	"err.sttBadFormat": "语音识别服务不支持当前录音格式，请更换兼容的接口",
	"err.sttQuota": "语音识别服务额度不足，请检查服务商账户",
	"err.sttBadKey": "STT API Key 无效，请检查设置",
	"err.sttFail": "STT 请求失败{0}：{1}",
	"err.sttUnsupported": "服务商不接受当前音频格式；请换用支持该格式的转写接口",
	"err.sttHttpFail": "STT 失败 ({0}): {1}",
	"err.sttBadJson": "语音识别接口返回了无法识别的 JSON 格式，原录音已保留",
	"err.sttHtml": "语音识别接口返回了网页而非转写结果，原录音已保留",

	"prompt.accuracy": "准确性要求：只依据转写内容；不得补造原文未明确提到的事实、人物、时间或待办。只修正能由上下文明确判断的识别错误；不确定的信息标注“待确认”。",
	"prompt.suffix": "请按“### 标题、### 类型、### 总结、### 待办事项、### 备忘内容”分节；标题不超过十个汉字且不含编号或时间。待办只写明确要求将来执行的动作；已完成的事、现状、原则说明和测试范围写入备忘。条件性安排须保留条件。",
	"err.aiQuota": "AI 服务额度不足，请检查服务商账户",
	"err.aiFail": "AI 请求失败{0}：{1}",
	"err.aiHttpFail": "AI 请求失败 ({0})",
	"err.aiUnparsable": "AI 服务返回了无法解析的内容，原录音已保留",
	"err.aiTruncated": "AI 总结达到输出长度上限，原录音已保留；请缩短录音或更换支持更长输出的模型",
	"err.aiEmpty": "AI 总结返回空内容，原录音已保留",

	"note.memoDefaultTitle": "备忘",
	"note.aiSummary": "### 📝 AI 总结",
	"note.original": "### 🗣️ 原话",
	"note.todoDefaultTitle": "待办事项",
	"note.memoPrefix": "备忘",
	"note.todoPrefix": "待办",
	"note.defaultInboxFolder": "录音",
	"note.noTodo": "无",

	"settings.heading": "🎤 语音笔记设置",
	"settings.guide": "⏱️ 默认录音上限 60 分钟。兼容接口保留压缩录音；豆包会将 WebM/MP4 转为 WAV，并检查转换后 100 MB 上限。服务商的时长、文件大小和格式限制各不相同；录音时请保持 Obsidian 在前台，手机锁屏可能中断。",
	"settings.maxMinutes": "最长录音时长（分钟）",
	"settings.maxMinutesDesc": "默认 60 分钟，可设为 0 手动停止。实际可处理时长仍取决于所选语音识别 API 的限制。",
	"settings.autoStop": "到点自动结束录音",
	"settings.autoStopDesc": "开启后到达时长上限自动停止录音并进入处理流程；关闭则到点只提醒、不强制停止。",
	"settings.floatingBtn": "显示手机悬浮球",
	"settings.floatingBtnDesc": "仅在 Obsidian 手机端显示；关闭后可从命令面板或侧边栏开始录音。",
	"settings.uiLanguage": "界面语言",
	"settings.uiLanguageDesc": "选择插件界面的显示语言。自动模式跟随 Obsidian 的界面语言（中文环境用中文，其余用英文）。",
	"settings.langAuto": "自动（跟随 Obsidian）",
	"settings.langZh": "中文",
	"settings.langEn": "English",
	"notice.langChanged": "✅ 界面语言已切换，设置页已刷新；命令与图标名称需重载插件后生效",

	"settings.sttHeading": "语音转文字 API",
	"settings.sttDesc": "填写兼容 multipart /audio/transcriptions 的地址、模型和 API Key；服务商可自行选择，并需支持当前音频格式。",
	"settings.sttKey": "语音识别 API Key",
	"settings.sttUrl": "语音识别 API 地址",
	"settings.sttModel": "语音识别模型",
	"settings.sttLang": "语言 (zh/en)",

	"settings.aiHeading": "AI 总结 API",
	"settings.aiDesc": "填写兼容 /chat/completions 请求格式的完整地址、模型和 API Key；不要求使用 OpenAI，服务商可自行选择。",
	"settings.aiKey": "AI API Key",
	"settings.aiUrl": "API 地址",
	"settings.aiModel": "模型",
	"settings.prompt": "总结指令（提示词）",
	"settings.promptDesc": "可自由编辑，改动会自动保存，重启不会丢失；编辑前的旧版本会自动存入下方历史。",
	"settings.savePrompt": "保存当前提示词到历史",
	"settings.savePromptDesc": "手动把当前正在使用的提示词存一份副本，方便以后切换回来。",
	"settings.restorePrompt": "恢复默认提示词",
	"settings.restorePromptDesc": "恢复插件内置默认提示词；当前提示词会自动存入历史。",
	"settings.promptHistory": "提示词历史",
	"settings.promptHistoryDesc": "选择一条历史提示词恢复使用；最多保留 20 条，最近使用在前。",

	"settings.outputHeading": "输出",
	"settings.inboxFolder": "录音保存目录",
	"settings.outputFolder": "笔记输出目录",
	"settings.showTranscript": "显示原始文本",
	"settings.deleteAfter": "处理后删除录音文件",
	"settings.deleteAfterDesc": "开启后成功生成笔记时将原音频移至回收站；关闭则保留录音文件。",

	"settings.emptyPromptLabel": "（空提示词）",
	"settings.saveToHistoryBtn": "保存到历史",
	"notice.promptEmpty": "⚠️ 提示词为空，无需保存",
	"notice.savedHistory": "✅ 已保存到提示词历史",
	"settings.restoreDefaultBtn": "恢复默认",
	"notice.restoredDefault": "✅ 已恢复默认提示词",
	"settings.selectHistory": "— 选择历史提示词 —",
	"notice.restoredHistory": "✅ 已恢复历史提示词",

	"settings.sttService": "语音识别服务",
	"settings.sttServiceDesc": "各服务的凭证分别保存，切换后无需重新填写。",
	"settings.providerCompatible": "兼容接口（硅基流动 / Whisper 等）",
	"settings.providerDoubao": "豆包语音",
	"settings.doubaoMode": "豆包识别模式",
	"settings.doubaoModeDesc": "控制台开通「豆包录音文件识别模型 2.0」时选择标准版 2.0。",
	"settings.doubaoModeStandard": "标准版 2.0（推荐）",
	"settings.doubaoModeFlash": "极速版（需单独开通）",
	"settings.doubaoGuide": "填写已开通所选语音识别服务的同一项目（旧版为同一应用）的凭证。标准版 2.0 使用 volc.seedasr.auc，提交后等待识别结果；极速版使用 volc.bigasr.auc_turbo。需有有效额度或余额；豆包聊天会员、聊天模型 Key 不可用于语音识别。",
	"settings.doubaoAuthMode": "豆包语音鉴权方式",
	"settings.doubaoAuthApiKey": "API Key（新版控制台）",
	"settings.doubaoAuthAppToken": "APP ID + Access Token（旧版控制台）",
	"settings.doubaoAppId": "豆包语音 APP ID",
	"settings.doubaoAccessToken": "豆包语音 Access Token",
	"settings.doubaoApiKey": "豆包语音 API Key",
	"settings.compatibleGuide": "填写支持 multipart 音频上传、Bearer Key 鉴权和 text 文字响应的 /audio/transcriptions 完整地址、模型及 API Key。默认使用硅基流动 TeleAI/TeleSpeechASR，服务商需支持当前音频格式。",
	"settings.sttApiKey": "STT API Key",
	"settings.sttUrlLabel": "STT API 地址",
	"settings.sttModelLabel": "STT 模型",
	"err.doubaoAppTokenMissing": "请先在语音转文字设置中填写豆包 APP ID 和 Access Token",
	"err.doubaoKeyMissing": "请先在语音转文字设置中填写豆包语音 API Key",
	"err.sttKeyMissing": "请先在语音转文字设置中填写 STT API Key",
	"err.sttUrlModelMissing": "请先填写 STT API 地址和模型",
	"err.aiKeyMissing": "请先填写 AI 总结的 API Key",

	"err.doubaoTooLarge": "豆包语音识别音频不能超过 100 MB，请缩短录音或压缩后重试",
	"err.doubaoConvertFail": "无法将录音转换为豆包支持的格式，请使用 WAV、MP3 或 OGG Opus 音频重试",
	"err.doubaoConvertTooLarge": "转换后的豆包语音识别音频超过 100 MB，请缩短录音后重试",
	"err.doubaoReadFail": "读取豆包语音识别音频失败",
	"err.doubaoReadCancel": "读取豆包语音识别音频已取消",
	"err.doubaoEncodeFail": "豆包语音识别音频编码失败",
	"err.doubaoSubmitFail": "豆包语音识别请求失败，请检查网络连接后重试",
	"err.doubaoQueryFail": "豆包语音识别结果查询失败，请检查网络连接后重试；原音频已保留",
	"err.doubaoTimeout": "豆包标准版识别等待超时，原音频已保留，请稍后重试；任务 ID：",
	"err.doubaoInvalidResult": "豆包语音识别返回了无效结果，请稍后重试",
	"err.doubaoNoText": "豆包语音识别结果缺少文字，请稍后重试",
	"err.doubaoAuthFail": "豆包语音识别鉴权失败，请核对语音服务凭证和鉴权方式。\\n",
	"err.doubaoNoPerm": "豆包语音识别无权限或凭证无效，请检查同一项目/应用是否开通 {0}。",
	"err.doubaoServiceStandard": "录音文件识别标准版 2.0（volc.seedasr.auc）",
	"err.doubaoServiceFlash": "录音文件极速版（volc.bigasr.auc_turbo）",
	"err.doubaoQuota": "豆包语音识别余额不足，请前往火山引擎控制台检查余额。\\n",
	"err.doubaoRateLimit": "豆包语音识别请求过于频繁，请稍后重试。\\n",
	"err.doubaoReqFail": "豆包语音识别请求失败。\\n",
	"err.doubaoBadFormat": "豆包语音识别不支持当前音频格式，请使用 WAV、MP3 或 OGG Opus",
	"err.doubaoEmptyAudio": "豆包语音识别收到空音频，请重新录音",
	"err.doubaoBusy": "豆包语音识别服务繁忙，请稍后重试",
	"err.doubaoFail": "豆包语音识别失败",
	"err.doubaoNoStatusCode": "（缺少服务状态码）",
	"err.hiddenCredential": "[已隐藏凭证]",
	"err.logId": "；日志 ID：",
};

const EN: Strings = {
	"ribbon.record": "Voice note — start recording",
	"cmd.record": "Start voice note (record)",
	"cmd.process": "Process recordings folder",
	"cmd.clearTodos": "Mark synced todos as done",

	"modal.title": "🎤 Voice Note",
	"modal.recording": "Recording, please speak...",
	"modal.noLimit": "(no limit)",
	"modal.warnDefault": "💡 Default limit {0}; keep Obsidian in the foreground — screen lock may interrupt recording",
	"modal.stop": "⏹ Stop recording",
	"modal.micDeniedTitle": "❌ Microphone access denied",
	"modal.micDeniedBody": "Allow Obsidian to use the microphone in your system settings, then try again.",
	"modal.micDeniedAlt": "💡 Alternatively, record with Obsidian's built-in recorder, save to the \"Recordings\" folder, then run \"Process recordings folder\" from the command palette (Ctrl+P).",
	"modal.close": "Close",
	"modal.startFail": "Could not start the recorder. Check your device's audio recording support.",
	"modal.limitAuto": "⏰ Maximum recording length reached — stopping automatically",
	"modal.overSuggested": "⚠️ Suggested length exceeded — please stop manually soon",
	"modal.secAuto": "⚠️ Auto-stopping in {0} s",
	"modal.secSuggested": "⚠️ Suggested length in {0} s — please wrap up",
	"modal.autoStopped": "⏰ Maximum length reached — recording stopped automatically",

	"notice.busy": "⏳ Already processing...",
	"notice.needBothKeys": "⚠️ Please set both the transcription and AI summary API keys first",
	"notice.needApiKey": "⚠️ Please configure the API keys first",
	"notice.cancelled": "Recording cancelled",
	"status.savingAudio": "📁 Saving recording...",
	"err.interrupted": "Recording was interrupted unexpectedly; the captured audio was saved to {0}. Check the microphone and app foreground state.",
	"status.transcribing": "🎧 Transcribing — long recordings may take a few minutes...",
	"status.noResult": "⚠️ No result",
	"notice.noSpeech": "⚠️ No speech detected\n📁 {0}\n💡 Open Obsidian's developer tools (Ctrl+Shift+I) to check the Console log, or verify the API key",
	"status.summarizing": "📝 AI summary...",
	"status.done": "✅ Done",
	"status.failed": "❌ Failed",
	"type.memo": "💭 Memo",
	"type.reminder": "📌 Reminder",
	"type.mixed": "🔀 Mixed",
	"type.note": "📝 Voice note",
	"notice.generated": "✅ {0} generated",
	"notice.folderMissing": "📂 Folder \"{0}\" does not exist\n💡 Try recording once with Obsidian's built-in recorder",
	"notice.noAudio": "📭 No audio files to process",
	"err.noContent": "No content recognized",
	"err.aiNoContent": "AI produced no note to save; the original recording was kept",
	"notice.okCount": "✅ {0} succeeded",
	"notice.failCount": ", {0} failed",
	"notice.allFailed": "❌ All failed",
	"err.memoSaveFail": "❌ Failed to save memo: {0}",
	"notice.markedTodos": "✅ Marked {0} todo file(s) as done",
	"notice.error": "❌ {0}",
	"notice.itemFailed": "❌ {0}: {1}",

	"err.sttTooLarge": "Recording exceeds the transcription service's file-size limit — shorten it or switch provider",
	"err.sttBadFormat": "The transcription service does not support this audio format — use a compatible endpoint",
	"err.sttQuota": "Transcription service quota exhausted — check your provider account",
	"err.sttBadKey": "Invalid STT API key — check your settings",
	"err.sttFail": "STT request failed{0}: {1}",
	"err.sttUnsupported": "Provider does not accept this audio format — use an endpoint that supports it",
	"err.sttHttpFail": "STT failed ({0}): {1}",
	"err.sttBadJson": "Transcription endpoint returned unrecognized JSON; the original recording was kept",
	"err.sttHtml": "Transcription endpoint returned a web page instead of a transcript; the original recording was kept",

	"prompt.accuracy": "Accuracy: rely only on the transcript. Never invent facts, people, times or todos not explicitly stated. Only fix recognition errors that can be determined from context; mark uncertain information as \"to be confirmed\".",
	"prompt.suffix": "Use the sections \"### Title, ### Type, ### Summary, ### Todos, ### Memo\". Keep the title under twelve words with no numbering or time. Todos must be explicit future actions only; put completed items, current state, principles and test scope into the memo. Preserve any conditions in conditional plans.",
	"err.aiQuota": "AI service quota exhausted — check your provider account",
	"err.aiFail": "AI request failed{0}: {1}",
	"err.aiHttpFail": "AI request failed ({0})",
	"err.aiUnparsable": "AI returned unparseable content; the original recording was kept",
	"err.aiTruncated": "AI summary hit the output limit; the original recording was kept. Shorten the recording or use a model with a larger output.",
	"err.aiEmpty": "AI returned an empty summary; the original recording was kept",

	"note.memoDefaultTitle": "Memo",
	"note.aiSummary": "### 📝 AI Summary",
	"note.original": "### 🗣️ Original transcript",
	"note.todoDefaultTitle": "To-do list",
	"note.memoPrefix": "Memo",
	"note.todoPrefix": "Todo",
	"note.defaultInboxFolder": "Recordings",
	"note.noTodo": "None",

	"settings.heading": "🎤 Voice Note Settings",
	"settings.guide": "⏱️ Default recording limit is 60 minutes. Compatible APIs keep compressed audio; Doubao converts WebM/MP4 to WAV and enforces a 100 MB post-conversion limit. Provider limits on length, size and format vary; keep Obsidian in the foreground — screen lock may interrupt recording.",
	"settings.maxMinutes": "Max recording length (minutes)",
	"settings.maxMinutesDesc": "Default 60; set to 0 to stop manually. Actual processable length still depends on your transcription API's limits.",
	"settings.autoStop": "Auto-stop at limit",
	"settings.autoStopDesc": "When on, recording stops at the limit and processing begins; when off, you only get a warning.",
	"settings.floatingBtn": "Show mobile floating button",
	"settings.floatingBtnDesc": "Shown only on Obsidian mobile; when off, start recording from the command palette or ribbon.",
	"settings.uiLanguage": "Interface language",
	"settings.uiLanguageDesc": "Language for the plugin interface. Auto follows Obsidian's interface language (Chinese for zh locales, English otherwise).",
	"settings.langAuto": "Auto (follow Obsidian)",
	"settings.langZh": "中文",
	"settings.langEn": "English",
	"notice.langChanged": "✅ Interface language changed. Settings refreshed; command and icon names apply after reloading the plugin.",

	"settings.sttHeading": "Speech-to-text API",
	"settings.sttDesc": "Enter an endpoint, model and API key compatible with multipart /audio/transcriptions. Any provider works as long as it supports the current audio format.",
	"settings.sttKey": "Transcription API key",
	"settings.sttUrl": "Transcription API URL",
	"settings.sttModel": "Transcription model",
	"settings.sttLang": "Language (zh/en)",

	"settings.aiHeading": "AI summary API",
	"settings.aiDesc": "Enter the full endpoint, model and API key for a /chat/completions-compatible API. OpenAI is not required.",
	"settings.aiKey": "AI API key",
	"settings.aiUrl": "API URL",
	"settings.aiModel": "Model",
	"settings.prompt": "Summary instructions (prompt)",
	"settings.promptDesc": "Freely editable; changes save automatically and survive restarts. The previous version is kept in the history below.",
	"settings.savePrompt": "Save current prompt to history",
	"settings.savePromptDesc": "Save a copy of the active prompt so you can switch back later.",
	"settings.restorePrompt": "Restore default prompt",
	"settings.restorePromptDesc": "Restore the built-in default prompt; the current one is saved to history first.",
	"settings.promptHistory": "Prompt history",
	"settings.promptHistoryDesc": "Pick a historical prompt to restore. Up to 20 are kept, most recent first.",

	"settings.outputHeading": "Output",
	"settings.inboxFolder": "Recording folder",
	"settings.outputFolder": "Notes folder",
	"settings.showTranscript": "Show raw transcript",
	"settings.deleteAfter": "Delete recording after processing",
	"settings.deleteAfterDesc": "When on, the source audio is moved to trash after a successful note; when off, recordings are kept.",

	"settings.emptyPromptLabel": "(empty prompt)",
	"settings.saveToHistoryBtn": "Save to history",
	"notice.promptEmpty": "⚠️ Prompt is empty — nothing to save",
	"notice.savedHistory": "✅ Saved to prompt history",
	"settings.restoreDefaultBtn": "Restore default",
	"notice.restoredDefault": "✅ Default prompt restored",
	"settings.selectHistory": "— Select a historical prompt —",
	"notice.restoredHistory": "✅ Historical prompt restored",

	"settings.sttService": "Transcription service",
	"settings.sttServiceDesc": "Credentials for each service are stored separately; switching does not require re-entering them.",
	"settings.providerCompatible": "Compatible API (SiliconFlow / Whisper, etc.)",
	"settings.providerDoubao": "Doubao Speech",
	"settings.doubaoMode": "Doubao recognition mode",
	"settings.doubaoModeDesc": "Choose Standard 2.0 if you enabled 'Doubao Recording Recognition Model 2.0' in the console.",
	"settings.doubaoModeStandard": "Standard 2.0 (recommended)",
	"settings.doubaoModeFlash": "Flash (separate activation required)",
	"settings.doubaoGuide": "Enter credentials from the same project (same app in the legacy console) that has the chosen service enabled. Standard 2.0 uses volc.seedasr.auc and polls for results; Flash uses volc.bigasr.auc_turbo. A valid quota or balance is required; Doubao chat membership and chat model keys do not work for speech recognition.",
	"settings.doubaoAuthMode": "Doubao auth method",
	"settings.doubaoAuthApiKey": "API Key (new console)",
	"settings.doubaoAuthAppToken": "APP ID + Access Token (legacy console)",
	"settings.doubaoAppId": "Doubao APP ID",
	"settings.doubaoAccessToken": "Doubao Access Token",
	"settings.doubaoApiKey": "Doubao API Key",
	"settings.compatibleGuide": "Enter the full /audio/transcriptions URL, model and API key that supports multipart audio upload, Bearer auth and a text response. Defaults to SiliconFlow TeleAI/TeleSpeechASR; the provider must support the current audio format.",
	"settings.sttApiKey": "STT API key",
	"settings.sttUrlLabel": "STT API URL",
	"settings.sttModelLabel": "STT model",
	"err.doubaoAppTokenMissing": "Please enter the Doubao APP ID and Access Token in speech-to-text settings first",
	"err.doubaoKeyMissing": "Please enter the Doubao speech API key in speech-to-text settings first",
	"err.sttKeyMissing": "Please enter the STT API key in speech-to-text settings first",
	"err.sttUrlModelMissing": "Please enter the STT API URL and model first",
	"err.aiKeyMissing": "Please enter the AI summary API key first",

	"err.doubaoTooLarge": "Doubao audio exceeds 100 MB; shorten or compress the recording and retry",
	"err.doubaoConvertFail": "Could not convert the recording to a Doubao-supported format; use WAV, MP3 or OGG Opus",
	"err.doubaoConvertTooLarge": "Converted Doubao audio exceeds 100 MB; shorten the recording and retry",
	"err.doubaoReadFail": "Failed to read audio for Doubao recognition",
	"err.doubaoReadCancel": "Reading audio for Doubao recognition was cancelled",
	"err.doubaoEncodeFail": "Failed to encode audio for Doubao recognition",
	"err.doubaoSubmitFail": "Doubao recognition request failed; check your network and retry",
	"err.doubaoQueryFail": "Failed to query Doubao recognition result; check your network and retry. Original audio kept",
	"err.doubaoTimeout": "Doubao Standard recognition timed out; original audio kept. Retry later. Task ID: ",
	"err.doubaoInvalidResult": "Doubao recognition returned an invalid result; retry later",
	"err.doubaoNoText": "Doubao recognition result contains no text; retry later",
	"err.doubaoAuthFail": "Doubao recognition authentication failed; check your speech credentials and auth method.\\n",
	"err.doubaoNoPerm": "Doubao recognition permission denied or invalid credentials; check whether {0} is enabled in the same project/app.",
	"err.doubaoServiceStandard": "Recording Recognition Standard 2.0 (volc.seedasr.auc)",
	"err.doubaoServiceFlash": "Recording Flash (volc.bigasr.auc_turbo)",
	"err.doubaoQuota": "Doubao recognition balance exhausted; check your balance in the Volcengine console.\\n",
	"err.doubaoRateLimit": "Doubao recognition rate limit exceeded; retry later.\\n",
	"err.doubaoReqFail": "Doubao recognition request failed.\\n",
	"err.doubaoBadFormat": "Doubao recognition does not support this audio format; use WAV, MP3 or OGG Opus",
	"err.doubaoEmptyAudio": "Doubao recognition received empty audio; record again",
	"err.doubaoBusy": "Doubao recognition service is busy; retry later",
	"err.doubaoFail": "Doubao recognition failed",
	"err.doubaoNoStatusCode": " (no service status code)",
	"err.hiddenCredential": "[credential hidden]",
	"err.logId": "; Log ID: ",
};

// modal.maxLabel needs interpolation; define as templates via dedicated helpers.
export const MAX_LABEL = {
	zh: (d: string) => `（最长 ${d}）`,
	en: (d: string) => ` (max ${d})`,
};

export function getStrings(lang: ResolvedLang): Strings {
	return lang === "en" ? EN : ZH;
}

/** Resolve "auto" to a concrete language using Obsidian's locale. */
export function resolveLang(setting: Lang): ResolvedLang {
	if (setting === "zh" || setting === "en") return setting;
	try {
		const loc = (moment.locale() || "").toLowerCase();
		if (loc.startsWith("zh")) return "zh";
		if (loc.startsWith("en")) return "en";
		const nav = (typeof navigator !== "undefined" ? navigator.language : "").toLowerCase();
		return nav.startsWith("zh") ? "zh" : "en";
	} catch {
		return "zh";
	}
}

/** Format a template like "Saved {0} to {1}". */
export function fmt(tpl: string, ...args: (string | number)[]): string {
	return tpl.replace(/\{(\d+)\}/g, (_m, i: string) => {
		const v = args[Number(i)];
		return v === undefined ? "" : String(v);
	});
}

// ==================== DEFAULT SUMMARIZATION PROMPTS ====================

export const PROMPT_ZH = `你是一名智能语音笔记助手。以下文本由语音识别（STT）自动生成，**可能包含错别字、同音字、漏字、断句错误**。

## 核心规则（必须先执行）
1. **语义修正**：对于明显不通顺、不合逻辑的词汇/短语，根据上下文推断正确含义并修正。例如：
   - "1元线行，为何方长了秋季" → 推断为 "一元线性回归"
   - "星入骨鱼竿" → 可能是 "星露谷物语里的鱼竿"
   - 同音字错误必须修正
2. **补全残缺**：如果句子明显断裂或不完整，根据前后文补全合理内容
3. **去噪**：忽略语气词、口头禅、重复的废话
4. **保留关键信息**：即使不确定某些词的准确形态，也要保留可能的含义，宁可保留不删

## 判断内容类型
- 提醒事项：包含任务、待办、时间约定、行动项
- 备忘录：信息、想法、知识点、会议内容，无明确行动项
- 混合：既有备忘又有待办

## 输出格式（严格按此格式，不要额外说明）

### 标题
提取一个简洁主题词（≤10字）。必须是内容的语义概括，**禁止**包含任何日期、时间、星期、数字编号、钟点。
正确示例："一元线性回归"、"明天开会讨论"、"星露谷鱼竿"
错误示例："2026-07-11"、"下午三点"、"18:30"、"周三"

### 类型
[提醒事项 / 备忘录 / 混合]

### 总结
用要点和编号列表组织关键信息，突出核心，简洁完整。

### 待办事项
（提醒/混合时输出；每个一行，- [ ] 开头；无待办写「- [ ] 无」）
- [ ] 示例

### 备忘内容
（备忘/混合时输出；整理成清晰备忘正文，修正所有识别错误，保留全部关键信息）`;

export const PROMPT_EN = `You are an intelligent voice-note assistant. The text below was generated by speech-to-text (STT) and **may contain homophone errors, typos, missing words and bad punctuation**.

## Core rules (apply first)
1. **Semantic correction**: infer the intended meaning of awkward or illogical words from context and fix them.
   - Homophone mistakes must be corrected.
2. **Complete fragments**: if a sentence is clearly broken or incomplete, reconstruct a sensible version from the surrounding context.
3. **Remove noise**: drop filler words, verbal tics and repetition.
4. **Keep key information**: if you are unsure of a word's exact form, keep the likely meaning rather than deleting it.

## Classify the content
- Reminder: tasks, to-dos, time commitments, action items
- Memo: information, ideas, facts, meeting notes with no clear action item
- Mixed: both memo content and to-dos

## Output format (follow exactly, no extra commentary)

### Title
A concise topic phrase (≤ 12 words). It must summarize the content semantically and **must not** contain any date, time, weekday, numbering or clock time.
Good: "Linear regression study", "Meeting on Friday", "Fishing rod guide"
Bad: "2026-07-11", "3 PM", "18:30", "Wednesday"

### Type
[reminder / memo / mixed]

### Summary
Organize the key information into bullet points and a numbered list. Highlight the essentials; be concise but complete.

### Todos
(For reminder/mixed only; one per line starting with "- [ ]"; if none, write "- [ ] None")
- [ ] Example

### Memo
(For memo/mixed only; write a clean memo body, fix all recognition errors and keep all key information)`;

export function getDefaultPrompt(lang: ResolvedLang): string {
	return lang === "en" ? PROMPT_EN : PROMPT_ZH;
}
