---
id: project-11-mist-canvas
title: Mist Canvas
type: project
aliases: [MistyGlass, misty-glass, MistyCanvas, Misty Canvas, 起雾玻璃水滴擦画]
status: confirmed
visibility: public
locale: zh-CN
routes: [/work?project=11]
updated: 2026-12-03
---
# Mist Canvas

从童年在起雾车窗上涂画的记忆出发，将手指留下痕迹的瞬间转化为可交互的数字雾面画布。作品属于 Creative Coding / Interactive Art，AI 辅助开发；核心图形体验在浏览器本地执行，不依赖远程 AI。

## 功能与架构

7 种画笔、7 个雨滴参数、4 种窗框情境、4 款预设背景、自定义相册、5 种画布比例、20 步历史快照、双语、程序化音效与 PNG/JPG 导出。React 19 / TypeScript / Vite / Tailwind CSS v4，Canvas 2D + WebGL1 / GLSL ES 1.00 + Web Audio API。最终功能依据 S1/S2。完整参数与工程脚本见原文。

## 过程与贡献

2026-10-13 已有 Google AI Studio 原型与 Rain Shader 增量讨论；明确雨滴默认关闭、条件面板、原有绘画不受干扰，以 Heartfelt 为视觉参考并指出初版偏差。Google AI Studio 六阶段复盘记录原型、接入、Shader 修复、引导、默认参数、相册。Mia 主导创意、需求、视觉判断与体验验收；Chat 提供历史讨论、原理拆解和修改指令协作；Codex 参与共同开发的历史文档有记载，但具体任务、提交和测试归属未取得原记录。不能沿用 Gatherly 的角色分工直接推断本项目。

## Agent 检索与回答

- 作品定位：感官记忆、互动艺术、创意编程。
- 设计能力：核心体验保护、独立可选功能、参考验收、相册完整工作流。
- 工程案例：五层合成、Shader 形态与折射、时间积分器、透明合成、相册持久化。
- 个人审美：用户明确确认集体记忆/回忆是长期审美偏好；细化归纳见审美档案。
- 事实边界：已完成由本人确认；源码未独立检查；无商业、用户数量、实测帧率、算法原创性或发布地址的证据。Heartfelt 参考来源与授权待补。技术理解可以结合协作实践描述，不声称独立完成所有实现。

## 关联档案

- [开发记录与证据](development-history.md)
- [工程实践](mist-canvas-engineering-cases.md)
- [审美时间线](aesthetic-preferences.md)
- [协同开发方法](collaboration-playbook.md)

2026-12-03，Mia 确认本项目整理稿可进入公开知识库。原始源码复盘、历史聊天和参考素材仍留在归档层，不直接进入 Agent 上下文。
