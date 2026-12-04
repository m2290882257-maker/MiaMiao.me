---
project_id: "10"
canonical_name: Gatherly
locale: zh-CN
route: "/work?project=10"
content_status: draft
updated_at: 2026-12-04
format: 个人 AI 辅助视觉灵感工作台
project_status: Windows 端日常使用中，持续迭代；未作为公开商业产品发布
role:
  - 需求发现与产品规划
  - 交互与视觉设计
  - 技术方案取舍
  - 人工 QA 与最终验收
collaboration: Codex 主要承担技术方案设计、工程实现、自动检查、修复与工程文档同步
deliverables:
  - Windows Electron 应用
  - Day Canvas 无限画布
  - 素材采集与本地持久化
  - AI 视觉关键词审阅流程
  - 搜索、时间导航、导入导出与备份恢复
source_documents:
  - knowledge/public/projects/10-gatherly/10-gatherly.md
  - knowledge/public/projects/10-gatherly/gatherly-engineering-cases.md
---

# Gatherly

## Hero Summary

Gatherly 是一个为真实创作过程搭建的私人视觉灵感工作台。它把散落的图像、笔记和审美关键词放回同一张可探索的画布，并让 AI 帮助整理，而不是替我决定什么值得留下。

## Project Facts

- **Format：**个人 AI 辅助视觉灵感工作台
- **Status：**Windows 端日常使用中，持续迭代
- **My role：**需求发现、产品规划、交互与视觉设计、技术方案取舍、人工 QA 与验收
- **Collaboration：**Codex 主要负责工程方案与实现，我负责产品方向、优先级和最终判断
- **Core stack：**Electron、HTML/CSS/JavaScript、Node.js、SQLite

## 01 — 从收藏图片，到建立自己的视觉语言

Gatherly 来自一个很具体的问题：视觉参考不断积累，但收藏本身很难转化为下一次创作中可以再次调用的设计语言。图片留在不同平台，描述它们的词却容易消失，真正需要表达风格时，依然要重新寻找和解释。

我希望它首先是一个安静、私人的工作空间。核心界面 Day Canvas 让图片、Quick Note 和关键词按照时间与空间关系自然聚集。平移、缩放和拖动保持直接，不被保存提示或 AI 任务打断。时间导航、本地搜索、导入导出和备份恢复都服务于同一个目标：让灵感进入工作台之后，还能被找到、理解和继续使用。

## 02 — AI 提供候选，用户保留决定权

Gatherly 使用 AI 从图像中提出视觉关键词，但这些输出不会直接成为正式知识。模型返回的内容会先经过结构校验、去重和数量限制，再进入 Accept、Pin 或 Dismiss 的人工审阅。只有被接受或固定、并完成持久化的关键词，才会进入搜索索引。

外部 AI 默认关闭。开启后，它只处理工作图和有限文本上下文；调用失败也只影响当前任务，不阻塞基础画布。这套流程不是为了让模型替我描述审美，而是把不确定的生成结果放进一个可检查、可修改、可拒绝的产品链路。

## 03 — 让“已经出现”真正等于“已经保存”

视觉工作台很容易制造一种错觉：图片已经出现在画布上，就像已经安全保存。Gatherly 将这两个状态明确分开。素材进入统一的 Durable Media 流程，经过格式检查、SHA-256 去重、本地原图保存，以及工作图和缩略图生成；失败、中断和修复都有对应状态。

画布操作先保持即时响应，再通过结构化修改、revision ACK、原子写入和恢复机制保证数据最终落盘。JSON 快照保存权威画布状态，SQLite 承担搜索与恢复。数据可靠性、异常状态和恢复路径也由此成为产品体验的一部分。

## 04 — 用规格、切片和验收控制 AI 协作

我通过与 AI 的持续讨论澄清需求、确定范围并检查技术选型。复杂功能不会一次性交给 Codex，而是先用 PRD、信息架构和交互流程固定目标，再拆成可以独立验收的 vertical slices。

Codex 主要承担技术方案、代码实现、自动检查和修复；我负责产品取舍、优先级、人工 QA 与最终验收。Gatherly 不只是一个正在使用的工具，也是一段让设计判断、工程约束和 AI 协作持续对齐的实践。

## Outcome & Boundary

Gatherly 已作为 Windows Electron 应用进入日常使用，支持画布整理、素材采集、Quick Note、AI 关键词审阅、时间导航、本地搜索、导入导出和备份恢复。它仍在持续迭代，目前不作为已公开发布或商业上线的产品描述。

## Source Mapping

- 产品定位、个人角色、功能与当前状态：`10-gatherly.md`
- 素材可靠性与采集生命周期：`gatherly-engineering-cases.md` Case 01
- 自动保存与恢复：`gatherly-engineering-cases.md` Case 02
- AI 审阅与用户决定权：`gatherly-engineering-cases.md` Case 03
- 画布性能与设计取舍：`gatherly-engineering-cases.md` Case 04
- Codex 协作与验收：`gatherly-engineering-cases.md` Case 05
