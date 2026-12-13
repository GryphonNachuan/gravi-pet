# Gravi Pet

一只以 AI Agent Token 消耗为经验、会升级和进化的桌面宠物。

- **已支持平台**：Google Antigravity（App / CLI / IDE）、Claude Code、Codex
- **技术栈**：Electron + Vue 3 + TypeScript（electron-vite）

## 核心玩法

- 读取 Agent 会话日志中的 Token 用量（input / cache / output）→ 加权换算为经验值
- 通过 Agent Hooks 实时驱动宠物动作（思考、工作、报错、完成、待审批提醒）
- 蛋 → 幼年 → 成长 → 完全体，完全体按使用习惯分支进化（工程师 / 探险家 / 书写者 / 均衡型）

## CLI 快速使用

```powershell
# 本地构建并全局注册 gravi-pet 命令
npm run cli:link

# 常用命令
gravi-pet start           # 后台启动桌宠浮层（默认命令；加 --fg 前台运行）
gravi-pet status          # 终端查看等级、经验条、Token 与 Hooks 状态
gravi-pet dashboard       # 打开图形化状态与统计面板
gravi-pet hooks install [平台|all]   # 一键安装 Hooks（antigravity / claude-code / codex / all）
gravi-pet hooks uninstall [平台|all] # 卸载 Hooks
gravi-pet evolve          # 触发孵化 / 进化演出
gravi-pet sync            # 同步全部 Antigravity 历史日志
gravi-pet reset           # 重置为 Lv.1 数码蛋
gravi-pet stop            # 关闭运行中的桌宠
```

## 目录

```
docs/
  DEVELOPMENT.md       完整开发文档（架构、管线、协议、里程碑）
  art/prompts.md       形象设定与提示词说明
  art/flow-prompts.md  Flow 即拿即用提示词（自动生成）
assets/                美术资源（阶段 1 已齐备：19 图 + 16 视频）
tools/art/             美术工具脚本（提示词生成 & 精灵图打包）
```

## 路线图

- [x] M0 美术精灵管线（16 段绿幕视频 → 透明像素精灵图 + 预览页）
- [x] M1 Electron + Vue 3 透明桌宠浮层 + 点击穿透 + 拖拽 + 动画渲染
- [x] M2 Antigravity 日志增量解析 + 经验/等级/进化系统 + 状态统计面板
- [x] M3 Hooks 实时联动 + 完成/审批提醒 + 孵化/进化演出
- [x] M4 系统托盘 + 首次引导 + Windows 安装包打包
- [x] M5-A 多平台生态扩展（Claude Code + Codex 日志解析与 Hooks 接入）
- [ ] M5-B 美术扩展（第二/三阶段动作 + Lv.30 完全体四分支）
