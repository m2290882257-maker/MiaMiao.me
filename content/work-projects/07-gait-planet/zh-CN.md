---
project_id: "07"
canonical_name: Gait Planet
locale: zh-CN
route: "/work?project=07"
content_status: draft
updated_at: 2026-12-04
format: 青少年智能步态健康产品与系统设计
project_status: 高校研究与原型实践；已完成机器学习模型、硬件反馈原型与 App 高保真设计
role:
  - 技术方案与交互方案推导
  - 产品策划
  - 用户研究参与
deliverables:
  - 智能运动鞋产品方案
  - 三路足底压力反馈原型
  - 步态识别相关机器学习模型
  - App 信息架构与高保真界面
source_documents:
  - knowledge/public/projects/07-gait-planet/overview.md
  - knowledge/public/projects/07-gait-planet/03-user-research.md
  - knowledge/public/projects/07-gait-planet/04-product-decisions.md
  - knowledge/public/projects/07-gait-planet/05-technical-architecture.md
  - knowledge/public/projects/07-gait-planet/07-product-case-library.md
---

# Gait Planet

## Hero Summary

Gait Planet 是一套面向青少年步态健康的智能鞋与伴生 App 概念。项目把不易察觉的行走习惯转化为可采集的足底信号、可理解的反馈和可以持续练习的行动路径。

## Project Facts

- **Format：**智能穿戴与 AIoT 产品系统
- **Status：**高校研究与原型实践
- **My role：**技术方案与交互方案推导、产品策划、用户研究参与
- **Research：**147 份问卷、20 人行为观察、10 人访谈
- **Deliverables：**机器学习模型、硬件反馈原型、App 信息架构与高保真设计

## 01 — 从“走姿不好”到可以被设计的问题

步态是长期形成的身体习惯，用户对自己的判断与真实行为可能并不一致。团队结合问卷、自然行走观察和访谈，分别理解自我认知、行为表现、改善动机与使用条件。我参与将研究结果收敛为一条产品链路：发现状态、获得反馈、采取调整并形成持续训练。

研究也暴露了需求冲突。用户希望提醒及时，却不希望在工作或公共场合受到显眼干扰。产品因此设置不同场景模式，让反馈强度、通道和时机随环境变化，而不是把提醒当作始终开启的功能。

## 02 — 把行为语言转化为技术信号

“改善步态”本身无法直接实现，需要继续拆成可观察、可测量的行为。前脚掌先着地对应足底压力出现的时间顺序，双足受力对应同步压力序列，内外八则需要结合足部朝向和运动状态。团队优先用后脚掌、前脚掌内侧与外侧三路压力，验证异常落地触发反馈的核心机制。

硬件原型使用 ESP32-S3、压力传感器和 LED，完整产品方案同时考虑运动信息、振动反馈和通信。团队完成了步态识别相关机器学习模型；训练数据属于保密信息，不进入公开页面。

## 03 — 按任务时效分配软硬件职责

鞋端承担采集、识别和即时提醒，App 负责解释数据、提供训练、管理设备与记录长期趋势。这不是简单地把功能拆到两个终端，而是按照反馈速度、注意力成本和信息复杂度分配职责：秒级判断留在本地，复杂信息放到用户可以主动查看的界面。

App 的价值因此不只是显示数据，而是把一次提醒延伸为理解、行动和复盘。这个项目让我更具体地理解，软硬件协同的关键不在设备数量，而在信息如何经过采集、判断、反馈和持续使用形成闭环。

## 04 — 先验证关键机制，再讨论完整产品

完整系统涉及鞋体、传感器、通信、模型、反馈和 App。原型没有同时证明所有能力，而是优先验证足底压力能否触发可感知的反馈，并以高保真界面表达后续训练和记录体验。

Gait Planet 目前属于研究与原型实践，不作为已经医疗验证、量产或商业上线的产品描述。项目能够确认的是研究过程、模型与硬件反馈机制原型，以及围绕这些证据形成的产品和交互方案。

## Outcome & Boundary

项目完成了步态识别相关机器学习模型、三路压力反馈原型、智能鞋产品方案及 App 高保真设计。页面不公开训练数据，也不将设计方案表述为医疗诊断或已经部署的健康服务。

## Source Mapping

- 项目定位、角色与成果：`overview.md`
- 研究样本与洞察：`03-user-research.md`
- 产品取舍与软硬件分工：`04-product-decisions.md`
- 原型与技术边界：`05-technical-architecture.md`
- 实践案例组织：`07-product-case-library.md`
