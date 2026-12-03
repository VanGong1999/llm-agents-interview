# README 与仓库增长 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 重写仓库公开入口并补充贡献说明，让 AI Agent 工程资料库更容易被理解、搜索、收藏和 Fork。

**Architecture:** 以 README 作为公开入口，采用中文主叙事和英文关键词辅助；以 CONTRIBUTING.md 作为可执行的贡献规范；GitHub Description、Topics 和传播动作不写入代码，作为交付说明给出。

**Tech Stack:** Markdown、现有 Astro/npm 项目、GitHub Actions。

**Spec:** `docs/superpowers/specs/2026-12-03-readme-growth-design.md`

## Global Constraints

- README 中的仓库规模使用当前登记值：15 个资料集、181 篇原始 Markdown。
- 本地开发要求 Node.js `>=22.23.4`。
- 不虚构官方原稿、不承诺自动摘要、不添加刷星或互刷策略。

## Review Focus

- 首屏链接必须指向实际仓库和 GitHub Pages 路径。
- Quick Start 必须与现有 `package.json` scripts 一致。
- 贡献流程必须说明 `src/data/content.js` 与 `src/data/documents.js` 的登记关系。
- 内容版权边界必须继续提醒来源归属和引用要求。
- Description、Topics 和增长建议必须与仓库实际内容相符。

### Task 1: 重写公开入口

**Files:**
- Modify: `README.md`

- [ ] 替换首屏为中英定位、Demo/GitHub 链接、规模数字和“适合谁”。
- [ ] 增加资料集导航、核心能力、Quick Start、目录结构、内容工作流、贡献入口、路线图和版权边界。
- [ ] 保留微信公众号离线存档、图片共享和部署说明，并统一为可扫描的小节。
- [ ] 检查所有 Markdown 链接和 shell 命令与当前仓库结构一致。

### Task 2: 降低贡献门槛

**Files:**
- Create: `CONTRIBUTING.md`

- [ ] 写明适合贡献的内容类型、资料目录约定、来源元数据、图片处理、登记代码和校验命令。
- [ ] 写明整理稿与官方原文的区分、版权与隐私要求，以及 Issue/PR 提交建议。

### Task 3: 验证交付

**Files:**
- Test: `README.md`, `CONTRIBUTING.md`, existing validation scripts

- [ ] Run `npm run validate` and confirm the existing content graph remains valid.
- [ ] Run `git diff --check` and inspect changed files for broken local links or stale counts.
- [ ] Report GitHub Description、Topics、社交分享文案和 30 天增长节奏，明确哪些需要维护者在 GitHub UI 中手动设置。
