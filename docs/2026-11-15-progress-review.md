# Mia 个人网站｜2026-11-15 产品与工程复盘

> 记录时间：2026-11-15（Asia/Shanghai）  
> 记录目的：同步今天完成了什么、为什么这样做、当前代码处于什么状态，以及下一轮应该从哪里继续。

## 1. 今日核心结论

建立了一套可持续迭代的个人作品集原型：先复刻稳定的视觉语言和交互骨架，再用浏览器反馈逐项校准，最后把确认成功的组件抽象成共享实现。

当前成果包括：

- 一个可运行的 Next.js 作品集原型。
- 完整首页，以及 Work、About、Awards、Travel、Photos、Tools 六类页面模板。
- 统一的四角固定控制、菜单、搜索、主题切换、Ask Mia AI 占位交互。
- 可复用的 Split Button 与 Reveal Button 两套按钮系统。
- GSAP 进入动画、视频视口播放、View Transition 渐进增强和 Reduced Motion 降级。
- 经过用户反馈主动删除的鼠标图片轨迹与 WebGL 图片隧道。
- 一套“单点验证成功后再批量推广”的实施流程。

最重要的产品决策是：视觉还原不等于保留参考站的全部效果。任何技术效果都必须服务于信息层级、可理解性和用户认可；如果效果干扰内容或偏离目标，就应被删除，而不是因为已经开发完成就继续保留。

---

## 2. 产品目标与范围

### 2.1 目标

在最终内容、图片和案例尚未准备完整的情况下，快速得到一个可运行、可验证、可继续替换内容的高还原度网站原型。

原型需要优先回答四个问题：

1. 参考站的视觉语言能否在 Mia 的品牌语境中成立？
2. Hero、菜单、按钮和卡片是否形成统一的交互系统？
3. 页面模板能否承载后续真实内容，而不需要重新搭结构？
4. 桌面端和移动端是否都有明确、可降级的体验？

### 2.2 当前保留范围

- Home
- Work
- About
- Awards
- Travel
- Photos
- Tools

### 2.3 明确取消或排除

- Music 页面不保留。
- 鼠标图片轨迹已取消。
- WebGL Hero 图片隧道已取消。
- Awards 与 Photos 内容卡不接入 Reveal Button。
- 最终文案、真实项目媒体、真实 AI 服务暂不接入。

---

## 3. 阶段进展

### 阶段 A / B：基础框架与完整首页

Git 检查点：`a9a6062 feat: complete stages A and B portfolio homepage`

完成内容：

- 初始化 Next.js、React、TypeScript、GSAP 工程。
- 建立全局设计变量、字体、颜色、间距、圆角和响应式规则。
- 完成首页 Hero、背景大字、固定四角控制。
- 完成六项循环的 Mosaic 项目布局。
- 完成三张 Now 状态卡。
- 完成摄影横向 Reel。
- 完成大型 Footer、邮箱复制状态和翻页时钟。
- 完成 Spotlight 搜索和键盘操作。
- 完成完整移动端布局。
- 内容使用结构化占位数据，方便后续替换。

为什么先做首页：

首页包含全站最重要的视觉语言和组件。如果首页的比例、按钮、固定控制和滚动节奏没有确认，直接扩展所有页面会放大返工成本。

### 阶段 C：页面模板

Git 检查点：`e2abaa0 feat: add stage C portfolio page templates`

完成内容：

- 建立动态路由 `app/[slug]/page.tsx`。
- 建立共享 `PageTemplate`。
- 将页面内容数据化到 `content/page-templates.ts`。
- 建立 Work、About、Awards、Travel、Photos、Tools 六类页面。
- 保持统一 App Shell，同时允许页面使用 Mosaic、Editorial、Dense、Travel、Photos、Tools 等不同网格。

为什么使用页面模板：

- 避免复制六份菜单、搜索、主题和 Footer 逻辑。
- 后续替换内容时主要修改数据，而不是重写布局。
- 统一修复可以一次覆盖多个页面。

### 阶段 D：高级效果

Git 检查点：`c579d4b feat: add stage D advanced motion effects`

初始实现：

- 鼠标图片轨迹。
- WebGL / Canvas 图片隧道。
- 视频进入视口播放、离开视口暂停。
- 原生 View Transition 渐进增强。
- Reduced Motion 降级。

后续结果：

- 鼠标图片轨迹被证明与目标视觉不一致，已在 `d8a4ba3` 中移除。
- WebGL 图片隧道同样被用户明确取消，当前工作区已删除 `HeroEffects.tsx`，但尚未形成新的 Git 提交。
- 视频视口播放、View Transition 和 Reduced Motion 保留。

这一步解决的问题：

高级效果不是默认正确。先实现、再用真实页面判断，能够把“技术能力展示”与“产品体验需要”分开。删除不合适的效果，是收敛产品，而不是开发失败。

---

## 4. 今天重点解决的问题

### 4.1 鼠标图片轨迹误用为静态背景卡片

问题：Work Hero 中出现了固定装饰卡片，但用户需要的是鼠标移动后才出现的图片轨迹。实际效果既没有形成轨迹，也干扰了主标题。

处理：用户最终决定取消该效果。代码被定向移除，其他 Hero、动效和页面结构保持不变。

产品原因：当实现无法稳定表达原意时，低质量保留比删除更损害体验。

### 4.2 Hero 图片隧道干扰内容

问题：首页底图中的 WebGL 图片隧道遮挡文字，造成首屏信息竞争。

处理：移除 `HeroEffects` 的引用、组件和专用样式，同时保留其他阶段 D 能力。

工程原则：删除时先查找全部引用，再分离独立样式和共享样式，最后运行类型检查与页面验证，避免连带破坏。

### 4.3 Split Button 连接处比例不准确

问题：Disc 与 Pill 之间的连接层过宽，视觉上像第三块胶囊，而不是短促的黏连。

处理：连接层由约 `34×30px` 收窄为 `14×14px`，横向缩放到 `55%`；Disc 与 Pill 仍保持 48px 同高，600ms 交换、箭头移动和逐字滚动保持不变。

推广过程：

1. 先只修改首页 Explore Work。
2. 用户确认后推广到右上 Menu 与右下 Ask Mia AI。
3. 再把内页旧版按钮替换成与 Home 相同的共享 `SplitButton`。

这体现了本项目最重要的工作方法：先做一个最小可验证样本，再推广到同类实例。

### 4.4 菜单 Pages 列表显示不完整

问题：在 1384×703 等视口中，Tools 被裁切；字号、间距、当前页状态和选择动画与参考站不一致。

处理：

- 菜单列表改为 `align-content: space-between` 的网格。
- 字号按断点使用 48 / 40 / 32 / 24px。
- 当前页面使用弱化灰色。
- 恢复 Ctrl、Alt、数字快捷键胶囊。
- 加入 12px 位移、弹性进入、35ms 交错。
- 恢复 500ms、18ms 字符交错的逐字滚动。
- 支持 Ctrl / Meta + Alt + 数字跳转。

验证：在 1384×703 与 831×703 视口下确认所有页面完整显示。

### 4.5 Home 与内页固定按钮不一致

问题：Home 使用完整 Split Button，六个内页仍使用旧版 `TemplateSplitButton`，导致尺寸、连接层和 Hover 行为分叉。

处理：提取 `components/SplitButton.tsx`，Home 和所有页面模板引用同一个组件，并删除旧版模板按钮 CSS。

工程收益：从“视觉相似”升级为“实现来源相同”，以后修改一次即可覆盖所有页面。

### 4.6 卡片 View 按钮缺少参考站的 Reveal 行为

问题：卡片只有圆形箭头，无法在 Hover 时显示明确的行动提示。

原站校准结果：

- 默认只显示右侧圆形箭头。
- Hover 整张卡片时，左侧 Pill 从箭头连接点展开。
- 展开时长 600ms。
- 缓动为 `cubic-bezier(.16,1,.3,1)`。
- 文字滚动 500ms，每字延迟 18ms。
- 移动端无 Hover 时只保留箭头。

实施过程：

1. 先只修改 Home 第一张项目卡。
2. 用户确认按钮方向后，整理所有同层级案例。
3. 用户排除 Awards 与 Photos。
4. 按 Home → Work → About → Travel → Tools 的顺序推广。
5. 抽取 `components/RevealButton.tsx` 作为共享实现。

当前数量：

| 页面 | Reveal 数量 | 标签 |
|---|---:|---|
| Home | 9 | View |
| Work | 6 | View |
| About | 5 | Read |
| Travel | 6 | View |
| Tools | 9 | Get |
| Awards | 0 | 保留原箭头 |
| Photos | 0 | 保留原箭头 |

Now Listening 因 Music 页面已取消，目前使用 `#now` 作为安全占位链接，后续需要真实目标。

---

## 5. 当前产品状态

### 已可进行视觉确认

- 全部七个页面路由可访问。
- 首页完整模块已搭建。
- 全局菜单、搜索、主题、Ask 面板可操作。
- 桌面与移动布局已建立。
- Split Button 与 Reveal Button 的交互语言统一。
- Work 页面保留视频视口播放示例。
- Reduced Motion 已提供全局降级。

### 仍是占位或待决策

- Mia 的真实项目、照片、奖项、履历和工具链接。
- Ask Mia AI 的真实服务连接。
- Spotlight 搜索的最终索引内容。
- Now Listening 的跳转目标。
- 卡片应跳转到独立详情页、当前页锚点还是外部链接。
- 真实项目视频与封面媒体。
- 最终部署、域名、分析与 SEO 策略。

---

## 6. 当前工程状态

### 技术栈

- Next.js 16
- React 19
- TypeScript 5
- GSAP 3 + `@gsap/react`
- Geist / Geist Mono
- 原生 CSS Custom Properties

### 核心文件

```text
app/
├─ page.tsx                 # Home 入口
├─ [slug]/page.tsx          # 页面模板动态路由
├─ globals.css              # 设计系统、布局与交互样式
└─ layout.tsx               # 全局 Layout 与字体

components/
├─ HomePrototype.tsx        # 首页结构与交互
├─ PageTemplate.tsx         # 六类内容页面共享模板
├─ SplitButton.tsx          # 固定控制与 Hero 的交换式按钮
├─ RevealButton.tsx         # 卡片 Hover 展开式按钮
└─ ViewportVideo.tsx        # 视频视口播放管理

content/
├─ site-content.ts          # 首页数据
└─ page-templates.ts        # 页面模板数据
```

### Git 检查点

| Commit | 说明 |
|---|---|
| `a9a6062` | 阶段 A / B：首页与基础系统 |
| `e2abaa0` | 阶段 C：页面模板 |
| `c579d4b` | 阶段 D：高级动效 |
| `d8a4ba3` | 移除鼠标图片轨迹 |

### 当前未提交状态

当前工作区仍包含今天后半段的校准结果：

- `app/globals.css` 已修改。
- `components/HomePrototype.tsx` 已修改。
- `components/PageTemplate.tsx` 已修改。
- `components/HeroEffects.tsx` 已删除。
- `components/SplitButton.tsx` 为新增文件。
- `components/RevealButton.tsx` 为新增文件。
- 本次新增 README 与复盘文档尚未提交。

因此，`d8a4ba3` 不是当前视觉状态的完整基线。继续开发前应先完成一次人工视觉确认，再建立新的 Git 检查点。

---

## 7. 验证与质量控制

今天采用的验证组合：

- `pnpm typecheck`
- `git diff --check`
- 本地路由 200 状态检查
- 浏览器 DOM / 可访问性树检查
- 桌面与窄视口截图检查
- 默认、Hover 等价焦点、当前页、菜单展开等状态检查
- 用户在浏览器中直接圈选问题区域

原则：

- 类型检查通过不代表视觉正确。
- 截图正确不代表键盘与 Reduced Motion 正确。
- 单页正确不代表共享模板没有分叉。
- 删除效果后必须检查引用、样式、路由和构建，而不是只看页面不报错。

---

## 8. 产品经理视角的流程复盘

### 有效做法

1. **分阶段交付**：先首页，再模板，再高级效果。
2. **视觉确认作为阶段门**：用户确认前不批量推广高成本组件。
3. **单点实验**：按钮先改一个，成功后再抽象和批量替换。
4. **明确排除项**：Music、鼠标轨迹、WebGL、Awards / Photos Reveal 都有清晰决策。
5. **保留内容占位**：在真实内容未准备时，先验证结构和视觉，避免等待。
6. **浏览器评论闭环**：问题定位到具体节点，减少“整体看起来不对”的沟通损耗。

### 可改进之处

1. 阶段 D 在用户确认动效价值前同时实现了多个高成本效果，产生了删除成本。
2. 早期 Home 与 PageTemplate 使用两套按钮实现，造成后续统一工作。
3. 部分 CTA 只有视觉，没有最终跳转模型，未来需要内容与信息架构补齐。
4. 当前 `globals.css` 体量较大，下一阶段应按功能拆分或至少建立清晰分区和 Token 文档。
5. 视觉回归仍主要依赖人工检查，可增加 Playwright 截图基线。

---

## 9. 全栈开发者视角的工程复盘

### 当前架构的有效部分

- 路由、页面结构与内容数据已经分离，适合在真实内容到位后批量替换。
- Home 和 PageTemplate 共享 Split Button、Reveal Button，关键交互不再依赖复制代码。
- 高成本效果曾被封装在独立组件中，因此删除 WebGL 时可以控制影响范围。
- GSAP 只负责需要时间线或滚动触发的部分，基础 Hover 主要由 CSS 完成，运行时负担相对可控。
- Reduced Motion、自定义光标设备判断和视频视口管理已经进入基础设施，而不是最后补丁。

### 当前技术债

- `app/globals.css` 同时承担 Token、组件、页面模板和响应式规则，继续扩展后维护成本会上升。
- Home 与 PageTemplate 仍各自维护部分菜单、搜索和面板逻辑，可进一步抽取 App Shell。
- 卡片链接目前多为页面锚点，占位数据还没有稳定的详情页数据模型。
- Ask Mia AI 只有前端占位，需要明确服务端接口、权限、数据范围和错误状态。
- 尚未建立自动化视觉回归、键盘路径测试和 Reduced Motion 测试。
- 当前工作区包含多个未提交修改，缺少一个覆盖最新视觉状态的稳定基线。

### 推荐的下一次工程收敛

1. 先提交当前已确认的视觉状态，不再叠加新功能。
2. 将 CSS 至少拆为 `tokens / shell / buttons / home / templates / responsive` 六个区域或文件。
3. 抽取共享 App Shell，统一菜单、搜索、主题和 Ask 面板状态。
4. 为内容卡建立稳定的 `href`、`status`、`media`、`external` 数据字段。
5. 用 Playwright 建立关键页面截图和键盘路径测试。
6. 在替换真实媒体前加入图片尺寸、视频 Poster、懒加载和性能预算。

## 10. 下一步建议

按优先级排序：

1. 用户完成本轮视觉确认。
2. 对当前工作区建立新的 Git 提交。
3. 提供最终内容清单：个人定位、项目、About、Awards、Travel、Photos、Tools。
4. 确定每张卡片的真实跳转目标。
5. 替换首页与页面模板的占位数据。
6. 接入真实图片与视频，并验证性能。
7. 确定 Ask Mia AI 的产品边界与数据来源。
8. 增加自动化视觉回归与关键键盘路径测试。
9. 完成 Metadata、Open Graph、Sitemap、Analytics 与部署配置。

完成标准不应是“所有页面都有内容”，而应是：信息架构清楚、真实内容可维护、交互语言统一、关键路径可访问、性能与降级策略可接受。

