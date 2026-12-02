---
id: project-10-gatherly
title: Gatherly
type: project
status: confirmed
visibility: public
locale: zh-CN
routes: ["/work?project=10"]
aliases: ["Gatherly", "AestheticBoard", "审美白板", "灵感白板"]
source_priority: 500
updated_at: 2026-12-02
---

# Gatherly

- 编号：10
- Canonical name：Gatherly
- 别名：AestheticBoard、审美白板、灵感白板
- 性质：个人 AI 应用开发实践
- 更新日期：2026-12-02
- 状态：confirmed；本轮已授权公开产品、技术、个人贡献及思考方式

## 背景与目标

Gatherly 是 Mia 私人灵感库构想的基础层，服务于 Vibe Coding 的视觉语言表达与日常灵感管理。需求来自真实创作过程中发现的问题和提效机会。Mia 通过与 AI 讨论逐步明确需求、产品范围和交互逻辑。

## Mia 的角色

Mia 主导需求发现、产品规划、交互与视觉设计，负责优先级、技术方案的最终取舍、主要人工 QA 和验收。她通过 Pinterest 收藏研究个人审美与安全感来源，并将发现用于视觉和交互设计。Codex 主要承担技术方案设计与实现、代码开发、自动检查、修复和工程文档同步。Mia 希望继续深入理解选型、开发及测试方法。

## 产品与交付

当前为 Mia 日常使用的 Windows Electron 应用。核心方向为 capture-first、temporal、spatial、local-first。已实现 Day Canvas 平移缩放、素材采集、对象空间关系、Quick Note、关键词候选审阅、时间导航、本地搜索、导入导出、备份恢复及小窗口采集。

## 技术实现

- HTML/CSS/JavaScript、Node.js、Electron、SQLite；Renderer 经 Preload 白名单 IPC 调用 Main，主进程集中管理媒体、持久化、网络和 AI。
- JSON 快照为权威画布状态；SQLite 为结构化投影、搜索及恢复镜像；文件系统保存媒体。采用 typed mutation、revision ACK、原子写入、retry queue、WAL 与恢复机制。SQLite 搜索使用 LIKE。
- Durable Media：magic bytes 校验、SHA-256 去重、original/working/thumbnail 分层、采集生命周期及修复。工作图最长边 1440，缩略图 360。
- Qwen3.7 Flash 连接器已实现，通过 DashScope OpenAI-compatible Chat Completions API 调用；默认 local-mock 为离线模拟。GPT-5.7 Luna 是禁用占位。Mia 于 2026-12-02 确认真实 Qwen 调用已成功，并已长期日常使用。
- 外部 AI 默认关闭，显式授权后处理工作图及有限文本上下文；密钥保留在主进程并使用 safeStorage 加密。模型候选经过结构校验、去重与用户 Accept/Pin，持久化 ACK 后进入正式搜索索引。

## 过程与贡献

Mia 通过与 AI 讨论澄清模糊需求，享受思维碰撞；同时关注与 Codex 开发、测试及纠错中形成的技术经验。项目以规格文档与可独立验收的 vertical slices 推进。设计工程规范引入 LOCKED / PROVISIONAL / OPEN / EXCLUDED，结合产品约束转译 Emil Kowalski Skills、Fluent 2、WCAG 与 MDN 的方法。高频画布操作保持即时，拖动 1:1 跟手，AI 异步反馈不阻塞画布。规范与实际验收记录分别管理。

## Agent 回答边界

可依据项目事实介绍 Mia 的产品定义、交互设计、人机协作与验收经验。准确描述 Codex 的工程执行贡献，并聚焦当前已经实现和正在使用的产品能力。

## 确认记录

- confirmed：Mia 本轮及上一轮明确确认的产品定位、个人职责、日常使用状态与协作经验；四份技术文档记录的实现事实；2026-12-02 确认真实 Qwen 调用成功及长期使用，并授权公开产品技术、个人认知和思考方式。
- private：未明确指定；凭据、私人素材、账号身份细节及未经授权的仓库信息不进入公开稿。
- 当前公开知识路径：`knowledge/public/projects/10-gatherly/10-gatherly.md`。

## 证据底稿

- 最终模型及API选型.md（2026-11-26）
- 具体代码贡献与开发分工.md（2026-11-26）
- 数据库与存储架构.md（2026-11-26）
- 专业设计工程规范.md（v0.2）
- Mia 在知识库访谈中的自述（2026-11-26、2026-12-02）
