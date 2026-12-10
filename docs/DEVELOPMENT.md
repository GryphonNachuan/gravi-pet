# Gravi Pet 开发文档

> 版本：v1.0 · 2026-12-10
> 定位：面向 Google Antigravity（并可扩展至 Claude Code / Codex）的 AI Agent 桌面宠物，以真实 Token 消耗为经验值，实现升级、进化与实时状态伴随。

---

## 1. 产品目标与核心体验

1. **Token 即经验**：自动读取本机 AI Agent 的真实会话日志，将 Token 消耗加权换算为经验值（XP），驱动宠物从数码蛋一路升级、进化。
2. **实时动作伴随**：接入 Agent Hooks，当 Agent 思考、敲命令、写代码、报错、完成任务或等待人工审批时，桌宠实时切换对应动画并弹出轻提醒。
3. **无感轻量化**：透明无边框浮层、空白像素鼠标穿透、不抢焦点、不阻断 Agent 执行（Hook 超时即静默放行）。
4. **多平台可扩展**：核心领域层与平台数据源解耦，首发完整支持 **Antigravity（App / CLI / IDE）**，预留 **Claude Code** 与 **Codex** 适配器接口。

---

## 2. 技术选型与系统架构

### 2.1 技术栈

| 模块 | 选型 | 说明 |
|---|---|---|
| 桌面框架 | **Electron** + **electron-vite** | 与 Vue 3 / TS 技术栈完全统一，Windows 透明窗口与点击穿透成熟 |
| 渲染层 | **Vue 3** + **TypeScript** + **HTML5 Canvas** | Canvas 设置 `imageSmoothingEnabled = false` 保证最近邻像素清晰 |
| 文件监听 | **chokidar** | 增量监听各对话目录的 `transcript_full.jsonl` |
| 本地 Hook 接收 | Node 内置 `node:http`（监听 `127.0.0.1`） | 零依赖，轻量接收 Hook POST 事件 |
| 数据持久化 | 原子写入 JSON 存档（`userData/save.json`）+ 游标文件（`cursors.json`） | 零原生 C++ 编译依赖，避免 Windows 打包 `node-gyp` 踩坑；数据量极大时可平滑升级 SQLite |
| 美术处理管线 | Node.js + `ffmpeg-static` + `sharp` | 抽帧、去末尾静止帧、绿幕抠图去绿边、对齐裁切、精灵图打包 |
| 打包分发 | **electron-builder** | 输出 Windows Portable / NSIS 安装包 |

### 2.2 进程与数据流架构

```mermaid
flowchart LR
  subgraph Host["本机 AI Agent 环境"]
    LOG["transcript_full.jsonl\n(App / CLI / IDE)"]
    HOOK["~/.gemini/config/hooks.json\n(hook-relay 脚本)"]
  end

  subgraph Main["Electron 主进程 (Node.js)"]
    PROV["AntigravityProvider\n(增量扫描 + 去重)"]
    SRV["Local Hook Server\n127.0.0.1:49123"]
    ENG["PetEngine\n(XP / 等级 / 进化 / FSM)"]
    STORE["SaveStore\n(save.json / cursors.json)"]
    TRAY["System Tray"]
  end

  subgraph Renderer["Electron 渲染进程 (Vue 3)"]
    PET["桌宠浮层窗口\n(Canvas 精灵 + 气泡 + 点击穿透)"]
    DASH["状态统计面板窗口\n(等级 / Token / 工具分布 / 设置)"]
  end

  LOG -->|chokidar 增量读| PROV
  HOOK -->|HTTP POST 500ms超时| SRV
  PROV -->|UsageEvent| ENG
  SRV -->|ActivityEvent| ENG
  ENG <--> STORE
  ENG -->|IPC push| PET
  ENG -->|IPC push| DASH
  TRAY --> PET
  TRAY --> DASH
```

---

## 3. 目录结构规划

```text
gravi-pet/
├── assets/                          # 原始美术资源（阶段 1 已齐备：19 图 + 16 视频）
│   ├── ref/                         # 设定图
│   ├── keyframes/                   # 1:1 首帧图
│   ├── keyframes_16x9/              # 16:9 补边图（已 gitignore）
│   └── video/                       # 定稿绿幕视频
│       ├── egg/                     # idle, wobble, hatch
│       ├── bit/                     # idle, think, work, happy, error, sleep, evolve
│       └── byte/                    # idle, think, work, happy, error, sleep
├── docs/
│   ├── DEVELOPMENT.md               # 本文档
│   └── art/                         # 形象设定与 Flow 提示词
├── tools/
│   └── art/
│       ├── build-flow-prompts.mjs   # 提示词生成脚本
│       └── build-sprites.mjs        # 【M0】视频 → 透明像素精灵图打包脚本
├── src/
│   ├── shared/                      # 主进程与渲染进程共享类型与纯逻辑
│   │   ├── types.ts                 # UsageEvent / ActivityEvent / PetState / Manifest
│   │   ├── progression.ts           # XP 公式、升级曲线、进化与分支判定（纯函数，易单测）
│   │   └── fsm.ts                   # 宠物动画状态机与优先级规则
│   ├── main/
│   │   ├── index.ts                 # Electron 入口、双窗口管理、Tray
│   │   ├── windows.ts               # 桌宠透明窗口 & 统计面板窗口创建
│   │   ├── ipc.ts                   # IPC 通道注册
│   │   ├── store.ts                 # 原子持久化（save.json / cursors.json）
│   │   ├── hookServer.ts            # 本地 HTTP Hook 接收服务
│   │   ├── hookInstaller.ts         # 一键安装/卸载 Antigravity hooks.json
│   │   └── providers/
│   │       ├── types.ts             # AgentProvider 统一接口
│   │       ├── antigravity.ts       # Antigravity 日志增量扫描与解析
│   │       ├── claudeCode.ts        # 【M5】Claude Code 适配器
│   │       └── codex.ts             # 【M5】Codex 适配器
│   ├── preload/
│   │   └── index.ts                 # contextBridge 暴露安全 window.graviApi
│   └── renderer/
│       ├── public/
│       │   └── sprites/             # 【M0 产物】透明精灵图 PNG + manifest.json
│       ├── src/
│       │   ├── pet/                 # 桌宠主窗口（Canvas 渲染、穿透检测、拖拽、飘字气泡）
│       │   └── dashboard/           # 统计与设置面板（等级、历史 Token、Hooks 管理）
│       ├── pet.html
│       └── dashboard.html
├── resources/
│   └── hook-relay.mjs               # 被 Antigravity hooks.json 调用的超轻量转发脚本
├── electron.vite.config.ts
├── package.json
└── tsconfig.json
```

---

## 4. 美术精灵图处理管线（M0）

### 4.1 原始视频现状与处理挑战
- 输入为 16 段 720p 绿幕 MP4（背景约 `#00FD00` ~ `#00FF00`）。
- Flow 首尾帧视频常见 2 秒后静止现象 → 必须自动裁剪末尾静止帧。
- 不同动作因有无气泡/灰烟/星星导致内容包围盒不同 → 若各自按自身包围盒裁切，切换动作时宠物主体会上下左右乱跳。

### 4.2 处理流程（`tools/art/build-sprites.mjs`）
1. **抽帧**：使用 `ffmpeg-static` 按 `10 fps` 抽取原始帧。
2. **去静止尾帧**：从末尾向前计算相邻帧平均像素差（MAD），连续低于阈值（如 `< 0.8`）的尾部静止帧自动裁掉（`hatch` / `evolve` 过渡动画保留最后 2 帧停顿）。
3. **绿幕抠图 + 去绿边（Despill）**：
   - 将满足 `G > 140 && G - max(R, B) > 50` 的像素透明化；
   - 对边缘半透明绿溢像素做 Despill（将 `G` 限制到 `max(R, B)`），彻底消除黑边外圈的绿毛边。
4. **统一画布对齐与像素化**：
   - 扫描单段视频所有帧的联合包围盒（Union BBox），按中心对齐映射到统一正方形画布（目标尺寸 `96×96` 或 `128×128`，采用最近邻/硬边缘缩放），确保同形态动作切换平滑无漂移。
5. **打包输出**：
   - 每段动画输出一张水平拼合的透明精灵图 `src/renderer/public/sprites/{form}/{anim}.png`；
   - 生成总索引 `src/renderer/public/sprites/manifest.json`：
     ```json
     {
       "egg": {
         "idle": { "src": "sprites/egg/idle.png", "frameWidth": 128, "frameHeight": 128, "frames": 18, "fps": 10, "loop": true }
       }
     }
     ```
   - 生成一份本地静态预览页 `tools/art/preview.html`，支持在深色/浅色背景下同时预览全部 16 段动画的透明边缘与循环效果。

---

## 5. 多平台数据接入与 Hook 协议

### 5.1 统一数据契约（`src/shared/types.ts`）

```ts
export type AgentSource = 'antigravity' | 'claude-code' | 'codex'

export interface UsageEvent {
  id: string               // 全局唯一去重键，如 antigravity:<convId>:<stepIndex>
  source: AgentSource
  sessionId: string
  model: string
  timestamp: string        // ISO8601
  inputTokens: number
  cacheReadTokens: number
  cacheWriteTokens: number
  outputTokens: number
}

export type ActivityKind =
  | 'session_start'
  | 'thinking'
  | 'tool_start'
  | 'tool_end'
  | 'error'
  | 'done'
  | 'need_approval'

export interface ActivityEvent {
  source: AgentSource
  sessionId: string
  kind: ActivityKind
  toolName?: string        // 如 run_command / write_file / browser_*
  error?: string
  timestamp: number
}
```

### 5.2 Antigravity 适配器（P0）

#### A. Token 日志增量读取
- **扫描根目录**（同时覆盖三端）：
  - `%USERPROFILE%\.gemini\antigravity\brain\*\ .system_generated\logs\transcript_full.jsonl`
  - `%USERPROFILE%\.gemini\antigravity-cli\brain\*\ .system_generated\logs\transcript_full.jsonl`
  - `%USERPROFILE%\.gemini\antigravity-ide\brain\*\ .system_generated\logs\transcript_full.jsonl`
- **目标记录**：`type === "PLANNER_RESPONSE"` 且包含 `input_tokens` / `output_tokens` 字段。
- **增量游标**：记录每个文件的 `{ byteOffset, lastStepIndex }` 到 `cursors.json`，重启或新行写入时只读新增字节，避免重复计算与全量扫描。
- **解析容错**：对单行 JSON 解析做独立 `try/catch` 封装；未来若官方字段改名，仅需修改 `antigravity.ts` 的字段映射层。
- **首次启动历史模式**：
  - 检测到历史日志时，允许用户在首次启动引导中二选一：
    - **从数码蛋开始新养**（记录当前所有文件的末尾游标为起点，后续新消耗才计入 XP，体验完整孵化进化）；
    - **同步历史经验**（一次性结算已有历史日志，直接直升对应等级）。

#### B. Hooks 实时事件接入
- **配置文件**：`%USERPROFILE%\.gemini\config\hooks.json`
- **安装策略**：读取现有 JSON（保留用户已配的所有 hooks），仅增删 `"gravi-pet"` 命名空间下的项，并在修改前自动备份为 `hooks.json.bak`。
- **转发脚本（`resources/hook-relay.mjs`）**：
  - 从 `stdin` 读取 Antigravity 传入的 Hook JSON；
  - 提取 `hookEventName`、`conversationId`、`toolCall.name`、`error`、`terminationReason`、`fullyIdle`；
  - 向 `http://127.0.0.1:49123/hook` 发非阻塞 POST（**硬超时 400ms**）；
  - 无论桌宠是否运行、网络是否成功，永远在 `stdout` 输出合法 JSON：
    - `PreToolUse` 输出 `{"decision":"allow"}`（绝不干扰权限审批）
    - 其他事件输出 `{}`，退出码恒为 `0`。

| Antigravity Hook | 条件 | 映射的 `ActivityKind` |
|---|---|---|
| `SessionStart` | — | `session_start` |
| `PreInvocation` | — | `thinking` |
| `PreToolUse` | 携带 `toolCall.name` | `tool_start`（同时统计工具分布） |
| `PostToolUse` | `error` 非空 | `error` |
| `PostInvocation` | — | 触发一次日志立即增量扫描结算 XP |
| `Stop` | `fullyIdle === true` 且无 error | `done` |

---

## 6. 成长数值、进化与状态机

### 6.1 经验与升级公式（`src/shared/progression.ts`）

- **单次调用 XP**：
  $$\text{XP} = \text{output} \times 1.0 + \max(0, \text{input} - \text{cacheRead}) \times 0.2 + \text{cacheRead} \times 0.02$$
  （向上取整，单次至少 `+1 XP`；不同平台可配置平台倍率系数，Antigravity 默认 `1.0`）
- **升级所需累计 XP**：
  $$\text{xpForLevel}(L) = \lfloor 100 \times L^{1.8} \rfloor$$
  示例参考：
  - Lv 1 → 5（孵化）：累计约 2,900 XP（几次正常对话即可破壳，早期正反馈快）
  - Lv 5 → 15（成长期）：累计约 38,000 XP（重度使用约 2–5 天）
  - Lv 15 → 30（完全体）：累计约 240,000 XP（深度使用 2–4 周）
- **效率指标（防鼓励浪费 Token）**：
  - 实时统计 **缓存命中率**（`cacheRead / input`）与 **任务顺畅度**（无报错工具占比），在面板展示宠物「专注度/效率评级（S/A/B/C）」，高效率提供轻量心情加成。

### 6.2 形态与进化机制

| 阶段 | 等级区间 | 形态 ID | 进化过渡动画 | 备注 |
|---|---|---|---|---|
| 数码蛋 | Lv 1–4 | `egg` | 达 Lv 5 触发 `egg/hatch` | 有活动时播 `egg/wobble` |
| 幼年期 | Lv 5–14 | `bit` | 达 Lv 15 触发 `bit/evolve` | 6 基础动作齐备 |
| 成长期 | Lv 15–29 | `byte` | 达 Lv 30 触发 `byte/evolve_*` | 6 基础动作齐备 |
| 完全体 | Lv 30+ | `kernel` / `voyager` / `quill` / `core` | M5 美术补齐后开放 | 按工具调用占比自动决定分支 |

> **手动/自动进化**：达到进化等级时，桌宠头顶冒出金色「✨ 可进化」气泡，点击（或自动触发）播放完整的破壳/进化动画并切换形态，避免用户刚好切屏错过演出。

### 6.3 桌宠状态机（`src/shared/fsm.ts`）

**优先级（高 → 低）**：`evolve / hatch`（独占播完） > `error`（播 1 轮约 2.5s） > `happy`（播 1 轮约 2.5s） > `work` > `think` > `idle` > `sleep`

- **防卡死兜底**：
  - 进入 `think` 超过 45 秒无新事件 → 自动回落 `idle`；
  - 进入 `work` 超过 60 秒无新事件 → 自动回落 `idle`；
  - 处于 `idle` 超过 15 分钟无任何 Agent 活动与鼠标交互 → 自动切入 `sleep`；
  - 蛋阶段（`egg`）自动映射：`think / work / happy / error` → `wobble`，`idle / sleep` → `idle`。

---

## 7. 桌面交互与窗口细节

1. **透明置顶浮层**：
   - `transparent: true`、`frame: false`、`alwaysOnTop: true`、`skipTaskbar: true`、`resizable: false`、`hasShadow: false`；
   - 默认窗口尺寸 `220×240`（居中渲染 `160×160` 放大像素精灵，上方留空间给经验飘字 `+128 XP` 与状态气泡）。
2. **逐像素点击穿透（Windows 关键）**：
   - 窗口默认 `setIgnoreMouseEvents(true, { forward: true })`；
   - 渲染进程监听 `mousemove`，读取 Canvas 当前像素 `alpha`（或角色包围盒）：
     - 指针在非透明像素或气泡 UI 上 → IPC 通知主进程 `setIgnoreMouseEvents(false)`（可点击/拖拽/右键）；
     - 指针移到透明区域 → 立即恢复 `setIgnoreMouseEvents(true, { forward: true })`。
3. **交互操作**：
   - **左键拖拽**：自由移动宠物在桌面（含多显示器）的位置并记住坐标；
   - **左键轻点**：戳一戳宠物，触发 `happy` 反应并显示简短等级/经验气泡；
   - **右键菜单**：打开状态面板、置顶开关、静音/提醒开关、调试模式（手动测试各动作与进化演出）、退出；
   - **系统托盘**：单击切换状态面板，右键快捷菜单，支持「找回宠物位置（重置到屏幕右下角）」。

---

## 8. 分阶段开发里程碑与验收标准

| 里程碑 | 核心交付内容 | 验收标准 |
|---|---|---|
| **M0 美术精灵管线** | 编写 `tools/art/build-sprites.mjs`；批量处理 16 段第一阶段视频输出透明精灵图 + `manifest.json` + 本地 `preview.html` | 浏览器打开 `preview.html`，16 段动画在深/浅背景下均无绿边、无尾帧停顿、无裁切、循环顺滑 |
| **M1 桌宠浮层骨架** | 初始化 `electron-vite` + Vue 3 + TS 项目；实现透明无边框置顶窗口、逐像素点击穿透、拖拽记位置、Canvas 精灵渲染与右键调试菜单 | `npm run dev` 启动后 Gravi 浮在桌面右下角；空白处可正常点击底层窗口；拖拽流畅；可右键切换所有 16 段动画与孵化/进化演出 |
| **M2 日志解析与成长系统** | 实现 `AntigravityProvider` 增量解析 `transcript_full.jsonl`、`progression.ts` 经验/升级/进化逻辑、原子存档、状态统计面板 | 能准确读取本机 Antigravity 真实 Token；新对话产生 Token 时宠物实时弹出 `+XP` 飘字并推进经验条；重启后数据不丢不重复 |
| **M3 Hooks 实时联动** | 实现本地 HTTP Hook 服务、`resources/hook-relay.mjs`、一键安装/卸载 `~/.gemini/config/hooks.json`、完整 FSM 联动 | 在 Antigravity 发消息时，宠物实时切 `think` → 调工具切 `work` → 报错切 `error` → 完成切 `happy` 并弹完成气泡；不阻塞 Antigravity |
| **M4 托盘与打包发布** | 系统托盘图标、开机自启开关、首次启动引导（新养 vs 同步历史）、`electron-builder` 打包 Windows 安装包 | 打包生成的 exe 在无开发环境依赖下可正常运行、安装 Hook 并记录成长 |
| **M5 生态扩展（后续）** | 接入第二/三阶段美术（拖拽/提醒/升级 + 4 完全体）；新增 `ClaudeCodeProvider` 与 `CodexProvider` | 支持 3 个 AI Agent 共同喂养同一只宠物，Lv 30 自动按工具偏好解锁完全体分支 |

---

## 9. 风险与应对

1. **Antigravity 日志格式变更**：所有 `transcript_full.jsonl` 字段解析集中在 `src/main/providers/antigravity.ts`，并附带单元测试样本，变更时单点修复。
2. **Hook 脚本阻塞 Agent**：`hook-relay.mjs` 强制 400ms 超时且吞掉所有异常，永远秒级返回允许放行。
3. **Windows 高 DPI 缩放模糊**：Canvas 内部按 `devicePixelRatio` 缩放，显式关闭 `imageSmoothingEnabled`，保证像素边缘锐利。
