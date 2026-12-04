---
project_id: "11"
canonical_name: Mist Canvas
locale: zh-CN
route: "/work?project=11"
content_status: draft
updated_at: 2026-12-04
format: 浏览器端创意编程与互动艺术作品
project_status: 已完成互动作品；无商业发布、用户规模或实测性能数据
role:
  - 创意与需求定义
  - 视觉判断与参考验收
  - 体验边界与交互要求
  - 协同开发与最终验收
deliverables:
  - 雾面擦画交互画布
  - WebGL 雨滴与折射效果
  - 本地背景相册
  - 历史快照与图像导出
source_documents:
  - knowledge/public/projects/11-mist-canvas/overview.md
  - knowledge/public/projects/11-mist-canvas/mist-canvas-engineering-cases.md
  - knowledge/public/projects/11-mist-canvas/aesthetic-preferences.md
  - knowledge/public/projects/11-mist-canvas/collaboration-playbook.md
---

# Mist Canvas

## Hero Summary

Mist Canvas 把童年在起雾车窗上用手指涂画的记忆转化为浏览器中的互动体验。雾、水滴、擦拭痕迹和窗外场景叠在同一块画布上，让每一次触碰都留下短暂而私人的痕迹。

## Project Facts

- **Format：**Creative Coding / Interactive Art
- **Status：**互动作品已完成
- **My role：**创意、需求、视觉判断、体验要求与验收
- **Technology：**React、TypeScript、Canvas 2D、WebGL、Web Audio
- **Deliverables：**互动画布、雨滴系统、相册、历史记录与图像导出

## 01 — 从感官记忆建立交互核心

作品从一个熟悉的身体经验出发：手指擦开车窗上的雾，短暂看见外面的光线，也留下属于自己的线条。它不是模拟一块普通绘图板，而是保留雾的阻隔、水滴的材料感和擦拭动作带来的记忆联想。

我主导创意、需求和视觉判断，并把“原有擦画不能被新功能破坏”作为开发边界。雨滴默认关闭，只有开启后才出现参数面板；新增功能不能阻断手写、撤销重做、背景选择和导出。

## 02 — 用复合画布保护不同材料

最终体验由清晰背景、雾层、擦画层、雨滴 WebGL 层和窗框组成。Canvas 2D 保留手写与快照逻辑，WebGL 负责逐像素折射和高光，导出时再按正确顺序合成为一张图。这样的结构让雨滴可以独立演化，而不需要重写核心绘画机制。

水滴效果以圆润形态、背景折射、暗边和高光为视觉基准。初版出现白色颗粒和针状拖尾后，我明确指出与参考的差异，并要求移除闪电、镜头缩放和全局明暗等无关效果。具体图形实现来自协同开发，不写成我独立完成的算法。

## 03 — 把参数和状态变成可理解的体验

雨滴出现频率和下滑速度曾被绑定在同一时间参数中，最终通过独立时间积分器拆开，让用户调整一个维度时不意外改变另一个。关闭雨滴后停止动画循环，透明区域保持原背景色，WebGL 不可用时保留基础降级路径。

作品还包括七种画笔、雨滴参数、窗框情境、预设背景、自定义相册、画布比例、20 步历史和图像导出。功能数量不是页面重点，更重要的是它们围绕同一个感官核心组织，而不是彼此竞争注意力。

## 04 — 让私人素材可以回来，也可以离开

相册支持点击和拖拽上传，将图片压缩后保存在浏览器本地。用户可以重新选择背景，也可以经过确认后删除；删除当前背景时会安全回到默认状态。首次引导在完成交互后隐退，避免长期占据创作空间。

这个项目也形成了一套协同开发方法：先确定视觉基准和保护边界，再拆分可复现偏差、局部实现与体验验收。编译成功并不等于完成，Resize、导出、开关、降级和参考视觉都需要分别检查。

## Outcome & Boundary

Mist Canvas 已完成浏览器端互动作品，核心图形体验在本地执行，不依赖远程 AI。页面不宣称 Mia 独立完成全部代码，也不补写商业发布、用户数量、算法原创性或实测帧率。

## Source Mapping

- 项目定位、功能与贡献边界：`overview.md`
- 图形与产品案例：`mist-canvas-engineering-cases.md`
- 感官记忆与审美来源：`aesthetic-preferences.md`
- 协同开发方法：`collaboration-playbook.md`
