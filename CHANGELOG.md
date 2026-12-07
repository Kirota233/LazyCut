# LazyCut 1.8.13 更新日志

## 1. LazyCut 与「小马剪辑台 / XM剪辑台」安装目录及运行环境完全独立隔离
- **独立默认安装目录与注册表项（`setup.nsi`）**：默认安装路径改为 `%LOCALAPPDATA%\Programs\LazyCut`，注册表键与卸载项独立为 `HKCU\Software\LazyCut`、`Uninstall\LazyCut`，安装标识改为 `lazycut-install.id`，安装与卸载不再读取、覆盖或删除原版「小马剪辑台 / XM剪辑台」的安装目录、桌面/开始菜单快捷方式及卸载信息。
- **独立数据目录、本地端口与单实例互斥锁（`XMStudioHost.cs`）**：本地 HTTP 端口改为 `37659`、单实例互斥锁改为 `Global\LazyCut_SingleInstance`，用户数据固定存放于 `%APPDATA%\LazyCut`（首次启动若尚未初始化且存在旧版配置，会自动无损复制 JSON 配置与坐标模板，不锁定原版 WebView2 缓存），支持与原版小马剪辑台同机并存及同时运行。

---

# LazyCut 1.8.12 更新日志

## 1. 修复远程控制下悬浮窗不可见问题
- **将悬浮窗防截屏属性（`WDA_EXCLUDEFROMCAPTURE`）由常驻改为仅截图瞬间临时开启**：此前小猫悬浮球、悬浮窗面板与录制提示窗在创建时默认常驻开启 `SetWindowDisplayAffinity(WDA_EXCLUDEFROMCAPTURE)`，导致 ToDesk、向日葵、Parsec、RustDesk 等远控与录屏画面中完全看不到悬浮窗。现改为平时保持 `WDA_NONE`（远控完全可见），仅在剪映草稿识别（`scan-capture`）及录制按钮截屏（`recording-capture`）的瞬间临时排除并在完成后立即恢复。

---

# LazyCut 1.8.11 更新日志

## 1. 修复样片水印输出视频斜纹花屏问题
- **修复非 16 像素对齐分辨率的解码行距错位（`WatermarkEngine.cs`）**：新增 `IMF2DBuffer.Lock2D` 与显示有效区（`MF_MT_MINIMUM_DISPLAY_APERTURE` / `MF_MT_GEOMETRIC_APERTURE`）读取，处理 `MF_SOURCE_READERF_CURRENTMEDIATYPECHANGED` 动态格式变化，并将解码帧规范化拷贝为紧凑自顶向下 `RGB32` 帧后再叠加水印写入编码器，彻底消除 `1080×1920`、`1920×1080`、`540×960` 等视频输出时的斜纹花屏。

## 2. 修复免 AI 草稿坐标识别与复用时偶发漏格问题
- **增强免 AI 网格识别稳定性（`DetectDraftCardsLocal`）**：引入全局等距水平网格对齐与行内空洞补全，并结合缩略图下方标题文字区校验，彻底解决暗色/低对比度草稿封面被误漏导致点击不到对应集数（如第 1 行第 11 列）的问题。
- **自动修复已有复用坐标文件（`RepairDraftGridHoles`）**：载入本地 `draft_grid_coords.json` 时自动检测并补全历史遗留的缺失槽位并写回磁盘，无需手动重扫即可恢复完整队列。

---

# LazyCut 1.8.10 更新日志

## 1. 同步 watermarker 最新水印图、横竖屏比例选择与单版本 Release 发布说明
- **同步 `Kirota233/watermarker` 最新竖屏与横屏水印图**：更新竖屏水印 `watermark.png`（`1080×1920`，30% 不透明度）并新增横屏斜纹水印 `watermark-landscape.png`（`1920×1080`，50% 不透明度）。
- **新增水印比例选择与高码率 AAC 转码**：主窗口「样片水印」与桌面悬浮窗均支持 **竖屏 (9:16) / 横屏 (16:9) / 自动匹配**（默认竖屏），同步原生引擎全画幅缩放覆盖与 192kbps AAC 音频转码（兼容回退 128kbps）。
- **优化 GitHub Release 发布说明**：自动从 `CHANGELOG.md` 仅提取当前版本更新记录作为 Release 说明，不再附带历史版本内容。

---

# LazyCut 1.8.9 更新日志

## 1. 同步 Kirota233/watermarker 最新水印图片与横竖屏比例逻辑
- **更换最新红薯样片水印图并新增横屏专用水印**：同步 `watermarker` 最新版竖屏水印 `watermark.png`（`1080×1920`，30% 不透明度）与新增横屏斜纹水印 `watermark-landscape.png`（`1920×1080`，50% 不透明度）。
- **新增水印比例选择（竖屏 9:16 / 横屏 16:9 / 自动匹配）**：在主窗口「样片水印」与桌面悬浮窗面板同步新增比例切换（默认竖屏 `9:16`），支持按比例切换预览图层，并在处理任务期间自动锁定比例切换，防止中途错配。
- **同步原生水印引擎缩放与高码率 AAC 音频转码**：`WatermarkEngine.cs` 支持按 `ratio`（含 `auto` 按视频宽高比自动匹配）选择竖屏/横屏内置水印图全画幅缩放覆盖，并将非 AAC/PCM 音轨统一高质量转码为 192kbps AAC（兼容回退 128kbps），避免剪映导出的 PCM 音轨视频无声。

---

# LazyCut 1.8.8 更新日志

## 1. 优化悬浮窗纵向拉伸自适应高度
- **批量导出、批量改名与样片水印列表框支持随悬浮窗高度自动拉伸**：移除 `.table-wrap` 与 `.jobs` 固定 `max-height: 150px` 限制，调整 `.scroll` / `.card` / `#jyPostScanArea` 为弹性列布局（`min-height: 0` + `flex: 1 1 ...`），向下拉长悬浮窗时可自动展开显示更多草稿、改名映射与水印任务记录，并保留内部独立滚动条。

---

# LazyCut 1.8.7 更新日志

## 1. 草稿识别免 AI 图像模式与坐标复用、正则改名支持子集及水印画质档位
- **新增「不依赖 AI（本地图像网格识别 + 坐标可复用）」与「依赖 AI」双模式**：新增 `DetectDraftCardsLocal` 本地视觉网格识别算法，最大化并下滑到底后可在 15ms 内免 AI 锁定所有草稿卡片点击坐标，并通过 `draft_grid_coords.json` 与「♻️ 复用坐标」一键加载复用，大幅减少对 AI 视觉接口的依赖。
- **「按集数模板」更名为「正则改名」并支持 `X-1/2/3` 子集形式**：支持识别与改名 `xxx18-1`、`xxx18-2`、`xxx18-3`、`离婚后18-2` 等拆集子集后缀，避免子集序号被丢弃或覆盖冲突。
- **样片水印新增 CRF 输出画质选项**：在主窗口水印工作台与桌面悬浮窗面板同时增加 `CRF 18（最高画质 12Mbps）/ 23（标准均衡 5Mbps）/ 28（极速轻量 2Mbps）` 三档画质切换，参考 `watermarker` 原版配置并在原生引擎任务下发生效。

---

# LazyCut 1.8.6 更新日志

## 1. 修复悬浮窗启动唤醒、托盘隐藏逻辑与托盘菜单美化
- **修复启动及二次启动唤醒时悬浮窗不显示问题**：在 `Program.Main()` 入口启用 `Win32.SetProcessDPIAware()` 统一桌面坐标系；新增单实例 `/__activate` 本地唤醒路由与 `ActivateMainAndCompanion()`，重复打开程序可自动恢复主界面并召唤隐藏中的悬浮窗；调整 `LayeredPetOrbForm` 先完成 `RenderLayered()` 分层位图渲染再应用截图穿透，优化 `EnsureCompanionPanelAsync()` 先布局显示父窗口再初始化面板 `WebView2`。
- **修复托盘在有小猫时点击「隐藏/召唤」反向展开面板问题**：修正 `HandleCompanionActionAsync("toggle")` 判断，只要桌面存在悬浮窗/小猫即优先完整隐藏，处于隐藏状态时再召唤出现。
- **精简与美化系统托盘右键菜单**：新增深色圆角自绘渲染器 `ModernTrayMenuRenderer` 与 `ModernTrayColorTable`，隐藏左侧空白边距并保留 DWM 圆角暗色样式，精简菜单项描述并根据状态动态切换「隐藏悬浮窗 / 召唤悬浮窗」。

---

# LazyCut 1.8.5 更新日志

## 1. 批量改名预览修复与悬浮窗防拖出屏幕限制
- **修复拖入文件改名生成预览误报「文件路径已变化或超出所选目录」**：移除 `JianYingEngine.ValidateRenamePlan` 对 Windows 云盘/OneDrive 同步目录文件 `FileAttributes.ReparsePoint` 标记的误拦截，拆分合法文件名校验提示，并在 `RegexPreview` 对模板做空白修剪；同步在悬浮窗面板 `companion-dock.mjs` 拖入文件或点击「选文件」时清空旧目录缓存，避免混淆目录与单文件预览状态。
- **新增悬浮窗与悬浮球防拖出屏幕限制**：为桌面悬浮球（`LayeredPetOrbForm`）与悬浮面板（`ResizablePanelForm`）增加屏幕工作区 `WorkingArea` 边界限位（含拖拽实时限位 `WM_MOVING` / `WM_EXITSIZEMOVE` / `OnMouseMove` 及 `ShowCompanionAsync` / `TickCompanion` 自动拉回），防止拖动过界或分辨率变化后找不到悬浮窗。

---

# LazyCut 1.8.4 更新日志

## 1. 恢复 2560px 全窗单次草稿扫描与提取字幕进程误判修复
- **恢复「AI 扫描草稿」单次全窗快速识别（`SinglePassScanPrompt` + `ParseCardsFast`）**：移除两阶段分区定位裁剪与锚点严格校验导致的识别失败问题；在保留主窗口面积优先选中、悬浮窗截图穿透（`WDA_EXCLUDEFROMCAPTURE`）及窗口平移补偿的前提下，将单次全窗截图分辨率提升至 **2560px**（JPEG 质量 88），并同时兼容 `0~1000` 归一化与原始像素坐标，确保多行与最右列草稿稳定识全。
- **修复「提取字幕 / 修改字幕」一直提示剪映未关闭问题**：识别并过滤 `Threads.Count == 0` 的 Windows 内核僵尸残留进程，支持识别最小化到任务栏的剪映窗口，并在桌面端已无剪映窗口时自动等待并清理无界面后台残留子进程（`JianyingPro` / `JianyingProTray` / `VEDetector`）。

---

# LazyCut 1.8.3 更新日志

## 1. 关键稳定性、主题显示与启动速度修复
- **彻底修复粘贴剧本后程序白屏崩溃**：移除 `BatchAnalysis` 后台进度卡对独立 `@phosphor-icons/react` 运行时的引用，改用纯内联 SVG 图标（`NavigationIcons.jsx`），并在升级包构建中强制复用全局基线 `react` / `react-dom`、增加根级 `AppErrorBoundary` 异常兜底；同步补齐 `WatermarkStudio` 分辨率空值保护与 `JianyingStudio` 状态归一化保护，防止局部响应缺失触发白屏。
- **修复浅色主题「添加模型」下拉列表对比度问题**：重构 `music-studio.css` 与 `global-themes.css` 中 `.model-menu`、`.model-menu-item` 及 `.model-fetch-action` 的主题令牌与选择器优先级，解决抹茶花园、日落蜜桃、iOS 柔和及纯色浅色主题下模型列表和「从接口拉取」按钮文字不清的问题。
- **大幅优化冷启动速度**：延后伴侣次要动画 GIF 预加载，异步化 `EnsureVeCreatorIntegrity()` 与首次本地曲库扫描，解除 WebView2 预热对首屏窗口的阻塞，并避免启动状态轮询触发全量硬件检测。

## 2. 合并上游最新能力（适配 LazyCut UI）
- **新增「本地部署」离线模型中心**：集成原生 C# 电脑配置检测（`LocalHardware.cs` / `LocalModels.cs`）与 Ollama 本地 Qwen / DeepSeek 模型部署管理。
- **扩展「国内 AI」四平台免 Key 工作流**：在内置免 Key 网页分析中新增对 **千问**、**Kimi** 的支持（与 DeepSeek、豆包并列切换），并完善 DeepSeek 官方/中转及千问 API 协议适配。
- **新增剪映「检查并拆分四行字幕」**：在 `02 字幕工程` 新增原生四行字幕拆分引擎（`JianYingSubtitleSplit.cs`），并与 LazyCut 专属的 `检测「XXX-1」复制为「XXX-2」`、常驻悬浮窗及坐标偏移修复保持完整兼容。

---

# LazyCut 1.8.2 更新日志

## 1. 修复「📸 截图识别」草稿坐标偏移与漏识别问题
- **两阶段草稿区域精准裁剪 + 2560px 原生分辨率**：第一阶段自动定位「草稿」网格区并裁掉剪映左侧导航栏，第二阶段对纯草稿网格区以原生像素（最高 2560px）进行卡片识别，并强化 AI 逐卡独立框选提示、严禁按固定间距向右推算，彻底解决横向累计偏移导致最右侧草稿点偏或漏识别的问题。
- **悬浮窗截图穿透 (`WDA_EXCLUDEFROMCAPTURE`)**：为悬浮球、悬浮窗面板与录制步骤引导窗启用 Windows 原生 `WDA_EXCLUDEFROMCAPTURE` 属性，悬浮窗全程保持可见、不隐藏不闪烁的同时，系统截屏自动穿透悬浮窗，避免遮挡剪映界面或干扰左侧边界识别。
- **剪映主窗口识别防小弹窗误判**：改进 `FindJianyingWindow` 窗口评分与 `RunScopedScan` 窗口面积对比逻辑，防止剪映小弹窗压过主窗口导致整张截图坐标集体向左偏移。
- **草稿卡片锚点记忆与窗口平移自动补偿**：恢复草稿封面/标题像素锚点记忆 (`RememberDraftAnchors`) 与批量导出点击前的窗口偏移校准 (`ResolveDraftClickPoint`)，支持剪映窗口移动或小幅滚动后自动对齐点击位置。

---

# LazyCut 1.8.1 更新日志

## 1. 核心体验修复与草稿拆集升级
- **修复搜索到的音乐可直接拖出至外部软件使用**：在原生 C# 宿主 (`XMStudioHost.cs`) 中完整解析音乐检索卡片的 `libraryId` / `trackId` / `/local-music/` 路径，并在调用 `DoDragDrop` 前主动释放 WebView2 鼠标捕获 (`ReleaseWebViewCapture`)，支持将本地音乐库检索到的音乐直接拖入剪映或其他软件。
- **粘贴多集剧本后自动识别与切分**：「文案拆解与智能配乐」粘贴多集剧本时自动切分剧集标签页；「跑量剪辑流」未手填剧名时自动从剧本提取剧名并在粘贴后自动导入识别全集。
- **批量导出/截图识别/录制坐标全程保持悬浮窗可见**：移除所有在截图识别、录制坐标或批量导出时自动隐藏悬浮窗的逻辑，保证悬浮窗在任何情况下均常驻可见。
- **录制坐标时弹出置顶步骤引导弹窗**：点击「🎯 录制坐标」时弹出置顶步骤引导窗口，实时高亮当前待按 `F8` 的操作步骤（含 `F8` 记坐标、`F9` 跳过、`F10` 中断提示）。
- **草稿自动拆集规则升级为 `XXX-1` → `XXX-2`**：检测草稿目录时自动将 `XXX-1` 草稿复制为 `XXX-2` 并将原出点设为入点。

## 2. 合并上游 v1.4.7 ~ v1.5.0 新功能（适配 LazyCut UI）
- **剧本与跑量剪辑流增强**：
  - 支持 **DeepSeek 官方 API** 直连分析剧本与本地配乐（候选短编号校验），并修复豆包官方网页版粘贴输入兼容。
  - **相邻三集音乐自动去重**：跑量剪辑流联合分析时自动排除相邻集已推荐的曲目，避免连续剧集重复使用同一首配乐。
  - **跑量剪辑流浮动进度卡 (`BatchProgressCard`)**：底部实时展示当前分析集数、完成进度百分比、用时与中断按钮，切换页面不断开后台分析。
- **本地音乐库多目录配额均衡**：连接多个音乐文件夹时按两轮配额均衡扫描，并规范化超长曲名，避免单目录占满上限。
- **50 款风格主题 + 纯色/自定义底色**：「接口与主题」新增「原有主题 / 风格主题 / 纯色外观」分类切换、主题搜索与自定义底色取色器。

---

# LazyCut 1.8.0 更新日志

## 1. 全新品牌升级：正式更名为 LazyCut
- **程序与安装包全面统一为 LazyCut**：主窗口标题栏、系统托盘菜单、桌面快捷方式、开始菜单入口、主程序 (`LazyCut.exe`)、卸载程序 (`卸载LazyCut.exe`) 与安装包 (`LazyCut-1.8.0-Windows-x64-Setup.exe`) 全部统一更名为 **LazyCut**，并无缝兼容老版本用户配置与素材目录。
- **官方仓库与自动更新源切换**：GitHub 仓库地址与在线自动更新源同步升级为 `https://github.com/Kirota233/LazyCut`。

## 2. 彻底修复「批量导出点击后鼠标不动也不点击」问题
- **移除阻塞导出的像素锚点与窗口句柄拦截检测**：彻底删除导出前循环 30 次（15 秒）比对标题/封面像素相似度的 `ResolveDraftPoint` (`WaitForDraftHome`) 检测、移除 `SafeClick` / `SafeDoubleClick` 在移动鼠标前的 `WindowFromPoint` 遮挡报错拦截、移除 `ClickButton` 的 10 次按钮图像模板匹配循环与 `WaitForExportDialogClosed` 阻塞等待，还原直接按坐标高速移动鼠标并点击的执行流程。
- **开始导出时自动收起置顶悬浮面板**：收到导出启动信号（`minimize`）时自动临时隐藏置顶悬浮窗面板，防止悬浮窗遮挡剪映草稿卡片或导出按钮，导出结束或中断后自动恢复面板显示。

## 3. 大幅提速「📸 截图识别」草稿扫描速度
- **去除开局 3 秒强制等待与冗余无损 PNG 编码**：移除截屏前 3 秒固定倒计时与无损全屏 PNG (`proofImage`) + 卡片锚点切片 (`RememberDraftAnchors`) 的冗余耗时操作，自动隐藏悬浮窗并置顶剪映后即刻截屏（1920px / JPEG 质量 82）。
- **两阶段扫描精简为单次 AI 全屏直出**：移除第一阶段「识别草稿标题分区（LocatePrompt / ParseScope）」与二次裁剪上传，改为单次视觉大模型请求直接返回全部草稿名称与点击坐标，扫描耗时缩短一半以上。
