# Gravi Pet

一只以 AI Agent Token 消耗为经验、会升级和进化的桌面宠物。

- **首发平台**：Google Antigravity（App / CLI / IDE）
- **规划支持**：Claude Code、Codex
- **技术栈**：Electron + Vue 3 + TypeScript（electron-vite）

## 核心玩法

- 读取 Agent 会话日志中的 Token 用量（input / cache / output）→ 加权换算为经验值
- 通过 Agent Hooks 实时驱动宠物动作（思考、工作、报错、完成、待审批提醒）
- 蛋 → 幼年 → 成长 → 完全体，完全体按使用习惯分支进化（工程师 / 探险家 / 书写者 / 均衡型）

## 目录

```
docs/            设计文档
  art/prompts.md       形象设定与提示词说明
  art/flow-prompts.md  Flow 即拿即用提示词（自动生成）
assets/          美术资源
tools/art/       美术工具脚本（node tools/art/build-flow-prompts.mjs 重新生成提示词）
```

## 路线图

- [ ] M1 Antigravity 日志解析 + 经验/等级计算
- [ ] M2 Electron 透明桌宠窗口 + 占位动画
- [ ] M3 Hooks 实时事件 + 完成/审批提醒
- [ ] M4 正式美术接入 + 进化系统
- [ ] M5 Claude Code / Codex 适配器
