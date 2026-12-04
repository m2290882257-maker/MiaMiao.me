---
project_id: "06"
canonical_name: SURBABEL
locale: zh-CN
route: "/work?project=06"
content_status: draft
updated_at: 2026-12-04
format: Unity MR 跨媒介叙事游戏
project_status: 已完成 MR 游戏开发，基本实现 AR—VR—AR 体验循环并正式展出
role:
  - 团队组长与游戏策划
  - 世界观、角色、机制与交互逻辑
  - 系统、关卡与文案策划
  - NPC 对话树与部分动态跟随系统
  - AI 视频创作与跨职能推进
deliverables:
  - Unity MR 游戏
  - 三大叙事场景与跨时空体验循环
  - NPC 对话与行为系统
  - AIGC 环境叙事影像
  - 展陈与跨媒介材料
source_documents:
  - knowledge/public/projects/06-surbabel/overview.md
  - knowledge/public/projects/06-surbabel/02-research-and-design-decisions.md
  - knowledge/public/projects/06-surbabel/03-world-and-gameplay.md
  - knowledge/public/projects/06-surbabel/04-technical-implementation.md
  - knowledge/public/projects/06-surbabel/05-aigc-and-production.md
---

# SURBABEL

## Hero Summary

SURBABEL 是一款以 Unity 开发的 MR 跨媒介叙事游戏。玩家以现实中的自己进入一个情感被剥离的太阳朋克文明，通过身体行动、空间穿梭与 NPC 协作，参与一次关于理性、情感和文明再启蒙的选择。

## Project Facts

- **Format：**Unity MR 跨媒介叙事游戏
- **Period：**2024—2025
- **Status：**完成开发并正式展出
- **My role：**组长、游戏策划、交互逻辑与部分系统实现
- **Core experience：**AR → VR → AR 的跨时空体验循环

## 01 — 让玩家自己的身体进入故事

项目从 2024 年课程实践发展为本科毕业设计。早期叙事围绕能源危机与意识上传，后续收敛为一个太阳朋克世界：文明为了效率剥除非理性要素，也逐渐失去行动能力与存在实感。AI 角色 META 因此邀请另一个时空中仍保有完整情感的玩家进入世界。

我担任组长和游戏策划，负责世界观、角色、机制、关卡流程与交互逻辑。玩家不再扮演预设角色，而是以自己的身份接受 META 的邀请。头显、现实空间与佩戴设备的动作由此都成为剧情的一部分。

## 02 — 用空间和动作承担叙事

体验由现实展陈、花梯、量子花园、沉滞之海和回到现实组成。玩家阅读档案、佩戴虚拟手环、穿过传送门，在植物交互与声音反馈中收集情感模块，最后面对是否唤醒文明的选择。

手环同时承担世界观道具、进度反馈和空间切换条件。传送门预览、接触触发、隧道运动与落地反馈被组织成一个连续事件，让空间转换不只是视觉效果，而是推进故事的动作。纸媒、来信、身份卡、概念影像和展陈材料则共同建立世界的现实入口。

## 03 — 把策划逻辑推进到引擎实现

我亲自搭建 VIDE 对话树及部分 Blaze AI 角色跟随逻辑，根据玩家行为切换对话、等待、导航、引导和动画状态。共鸣菌菇关卡会区分正确、错误和多次失败，终局也会根据玩家选择进入不同分支。它们是规则化对话与行为系统，不是运行时大语言模型。

我也参与角色绑定与动画、隧道模型及基础材质、粒子、Timeline 过场和角色语音实践。Meta SDK、Passthrough、Stencil、Shader Graph 等属于团队技术链，页面不会把全部团队实现归为我的个人成果。

## 04 — 在跨职能协作中完成体验闭环

我负责协调策划、美术特效与程序，并用关卡需求表连接道具、玩家动作、NPC 行为、程序条件和剧情反馈。花梯 AIGC 影像承担文明历史与视觉风格表达，按镜头需求比较并选择不同生成工具，再通过剪辑完成节奏与衔接。

项目基本实现 AR—VR—AR 体验循环并正式展出。部分功能因开发周期、首次 MR 实践和项目体量被缩减；具体关卡实装范围、商业上线和量化效果没有被补写。

## Outcome & Boundary

SURBABEL 完成了 Unity MR 游戏、跨媒介叙事材料、NPC 系统、AIGC 影像和展陈。页面区分 Mia 的个人实践与团队技术，不将虚构 AI 角色 META 描述为接入 LLM 的智能体。

## Source Mapping

- 项目演进、角色与成果：`overview.md`
- 研究与设计取舍：`02-research-and-design-decisions.md`
- 世界观、流程与机制：`03-world-and-gameplay.md`
- 个人实现与团队技术：`04-technical-implementation.md`
- AIGC 与团队协同：`05-aigc-and-production.md`
