# DUNC 参考站：站内作品详情模式复刻指导

> 状态：第一阶段已实现并完成桌面/移动端验证（2026-11-23）  
> 参考页面：[Micha Brandt — DUNC](https://michabrandt.de/work/dunc)  
> 目标页面：Mia 个人网站的 Home 与 Work 作品入口  
> 核心约束：作品详情不是新网站，也不切换到新的 URL；它是现有网站内部的“详情模式”。

## 1. 本次目标的准确理解

点击 Home 或 Work 中任一作品的 `View` 后：

1. 当前页面进入全屏作品详情模式，地址栏保持原样。
2. 页面视觉结构参考 DUNC：左侧为固定项目摘要，右侧为可滚动的视觉叙事。
3. Mia 网站既有的四个固定控件继续存在并可操作：
   - 左上：Mia Miao 身份按钮；
   - 右上：Menu；
   - 左下：主题切换；
   - 右下：Ask Mia AI。
4. 详情内部增加 `Back`，浏览器返回键也具有相同作用。
5. 返回后恢复到来源页面、原来的精确滚动位置和原作品卡片焦点。
6. Home 与 Work 共用一套详情组件和数据，不复制两套实现。

这不是普通的“跳转到 `/project/xxx` 路由”，而是同一文档内的详情视图状态。

## 2. 参考站分析结论

以下结论分为三类：

- **实测**：在浏览器中滚动、点击与展开后观察得到；
- **源码确认**：由页面结构或样式规则确认；
- **Mia 适配**：为满足本站既有控件、字体和返回逻辑而做的设计转换。

### 2.1 整体构图

参考站采用白色背景和非对称双栏结构：

- 左栏是项目标题、简介及 `More Info`，桌面端固定在视口内；
- 右栏是连续滚动的案例视觉叙事；
- 右栏内容并非规则卡片网格，而是全宽图、双列图、文字段落和视频交替组成；
- 图片圆角统一，模块之间使用紧凑且稳定的间距；
- 页面底部只有版权和 `Next Project`，没有厚重的传统页脚。

在约 1440px 宽的实测视口中，右侧内容从页面约 34% 处开始。源码中的列配置在常规桌面宽度为左侧约 4/12、右侧 8/12；超宽屏可收紧为左侧 3/12、右侧 8/12，并将右栏靠右对齐。

### 2.2 固定左栏

源码确认的关键行为：

```css
@media (min-width: 768px) {
  .fixed-left {
    position: fixed;
    z-index: 1;
  }
}

@media (max-width: 767px) {
  .fixed-left {
    position: static;
  }
}
```

因此桌面端滚动时，左侧项目信息保持不动，右侧内容持续向上滚动；移动端则切换为普通单列文档流，避免固定信息挤压内容。

### 2.3 More Info

`More Info` 不是弹窗，而是在左栏原位置向下展开的手风琴。实测展开后显示：

- Concept；
- What it shows；
- My role；
- Year。

其动效重点是高度与透明度联动，不需要夸张旋转或弹簧效果。展开后左栏仍固定，右栏滚动关系不变。

### 2.4 媒体叙事

参考站媒体排列遵循“项目故事”而不是“统一图库”：

1. 首屏大图建立项目气氛；
2. 大标题和短说明交代一个阶段；
3. 双列媒体展示对照或系列；
4. 全宽媒体强调关键画面；
5. 图像、短视频和文字按内容节奏交替；
6. 最后一组媒体结束后进入 `Next Project`。

图片悬停规则由源码确认：

```css
.media {
  overflow: hidden;
}

.media img {
  transition: transform 800ms ease;
}

.media:hover img {
  transform: scale(1.05);
}
```

这与 Mia 现有 Work 卡片的轻微放大方向一致，应保留并统一成同一个 motion token。

### 2.5 字体、颜色与链接

参考站自身主要使用 Manrope Variable，并使用约 401 与 599 的字重组合；页面结构字体紧凑、正文较小、行高克制。页面基础颜色主要是：

- 背景：纯白或近白；
- 正文：近黑；
- 次级文字：中灰；
- 链接下划线动效：蓝色，约 2px，横向从 0 展开到 100%。

Mia 网站已经建立 Creato 字体规范，因此不覆盖全站字体。最终确认并已实现的组合是：

- 网站四角控件：保持现有字体与样式；
- 详情标题、章节标题、正文、标签与元数据：仅在详情层使用本地 `Manrope Variable`；
- 网站 Home、Work 与四角控件：继续使用现有 Creato/正文 token，不受详情字体影响；
- 字号、行高、栏宽与留白按参考站比例复刻。

### 2.6 动效强度

参考页面不是重型滚动特效站。它的体验主要来自：

- 固定左栏与滚动右栏的空间关系；
- 图片轻微放大；
- More Info 展开；
- 页面进入/退出的淡入与遮罩过渡；
- 视频在可视区域内播放；
- 底部 Next Project 的连续浏览。

因此复刻重点应是节奏、层级与稳定性，而不是增加大量视差或滚动扭曲。

## 3. Mia 站内的推荐架构

### 3.1 共享 Site Chrome

当前 Home 与通用页面模板各自渲染固定控件。实施详情模式前，先把它们抽成唯一的 `SiteChrome`：

```text
SiteShell
├─ SiteChrome
│  ├─ IdentityControl      左上
│  ├─ MenuControl          右上
│  ├─ ThemeControl         左下
│  └─ AskMiaControl        右下
├─ SourcePage              Home 或 Work
└─ ProjectDetailView       打开时出现
```

这样能避免详情打开后出现两套按钮，也能确保控件在详情进入和退出时完全不移动、不重新播放入场动画。

### 3.2 同网址详情模式

实现使用共享的 `useProjectDetail` 控制器管理。当前 Home 与 Work 各自只保留一个轻量控制器实例，数据、历史协议、视图与关闭逻辑完全共用，不引入不必要的全局 Provider：

```ts
type DetailOrigin = {
  source: "home" | "work";
  projectId: string;
  scrollY: number;
  focusElementId: string;
};
```

打开流程：

1. 记录来源页面、项目 ID、`scrollY` 和触发按钮；
2. 向浏览器历史栈压入一条“相同 URL”的状态记录；
3. 冻结来源页面滚动；
4. 显示详情视图；
5. 将键盘焦点移动到详情标题或 Back。

核心历史逻辑：

```ts
history.pushState(
  {
    kind: "mia-project-detail",
    projectId,
    source,
    scrollY,
  },
  "",
  window.location.href,
);
```

第三个参数仍是当前 `window.location.href`，因此地址栏不改变，但浏览器返回键可以关闭详情。

关闭流程：

- 详情中的 Back：优先调用 `history.back()`；
- 浏览器返回：监听 `popstate` 后关闭详情；
- 恢复来源页面的滚动位置；
- 将焦点还给原来的 View 按钮。

如果当前历史项不是详情状态，Back 应执行安全的直接关闭，防止用户从刷新或异常状态进入时无响应。

### 3.3 滚动容器

详情打开后：

- 页面底层不能继续滚动；
- 详情本身拥有独立的纵向滚动容器；
- 使用 `overscroll-behavior: contain`，防止滚动传递到底层；
- 关闭详情时恢复原 `scrollY`，误差目标不超过 2px；
- 来源内容设为 `inert` 与 `aria-hidden`，但四角控件不放入 inert 区域。

推荐层级：

| 层级 | z-index | 内容 |
|---|---:|---|
| 来源页面 | 0 | Home / Work |
| 详情背景与内容 | 200 | ProjectDetailView |
| 详情固定左栏 | 220 | 标题、More Info、Back |
| Mia 四角控件 | 300 | Identity、Menu、Theme、Ask |
| Menu / Ask 弹层 | 400 | 全局交互面板 |
| 自定义光标 | 500 | 如继续使用 |

## 4. 桌面视觉规范

### 4.1 安全区域

详情内容必须避让既有控件：

```css
--detail-page-x: clamp(18px, 2vw, 30px);
--detail-safe-top: 112px;
--detail-safe-bottom: 96px;
--detail-gap: 16px;
--detail-radius: 16px;
```

顶部 112px 是内容安全区，不代表四角控件需要移动。Back 放在左栏内，并位于身份按钮下方，不能占用左上按钮的位置。

### 4.2 栅格

| 视口 | 左栏 | 右栏 | 行为 |
|---|---:|---:|---|
| 1600px 以上 | 3/12 | 8/12 | 右栏靠右 |
| 768–1599px | 4/12 | 8/12 | 16px 栏间距 |
| 767px 以下 | 12/12 | 12/12 | 单列，左栏取消固定 |

右栏媒体模块统一使用 16px 左右的水平与垂直节奏。圆角保持同一 token，不能每张图片各用不同数值。

### 4.3 左栏内容顺序

```text
Back
项目编号 / 类型
项目标题
英文短介绍
More Info
  ├─ Concept
  ├─ What it shows
  ├─ My role
  ├─ Deliverables
  └─ Year
```

标题和短介绍首屏直接可见，详细字段折叠，避免左栏过密。

### 4.4 右栏内容顺序

```text
Hero media
Intro text block
Full-width media
Paired media
Section heading + body
Video / image sequence
Outcome / final media
Next Project
```

不是每个项目都必须拥有相同数量的模块，但必须共用同一套模块类型和间距规则。

## 5. 移动端适配

移动端不能机械压缩桌面双栏，应改为：

1. 四角控件继续采用网站现有移动端规范；
2. 详情内容顶部避让身份与菜单按钮；
3. Back 作为内容第一项；
4. 左栏改为普通文档流；
5. More Info 在标题下原位展开；
6. 所有媒体默认单列；
7. 只有明确成组且屏幕宽度允许的图片才保留双列；
8. Ask Mia 按钮不能遮挡 Next Project 或视频控制条；
9. 页面底部增加与右下固定按钮匹配的安全间距。

## 6. 数据模型

建议为详情页建立独立但可追溯到现有 Markdown 的结构化数据：

```ts
type ProjectDetail = {
  id: string;
  number: string;
  displayTitle: string;
  category: string;
  year?: string;
  intro: string;
  concept?: string;
  whatItShows?: string;
  role?: string[];
  deliverables?: string[];
  hero: ProjectMedia;
  sections: ProjectSection[];
  nextProjectId?: string;
};

type ProjectMedia = {
  kind: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  aspectRatio?: string;
  objectPosition?: string;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
};

type ProjectSection =
  | { type: "text"; eyebrow?: string; title: string; body: string }
  | { type: "media"; media: ProjectMedia }
  | { type: "pair"; media: [ProjectMedia, ProjectMedia] }
  | { type: "gallery"; media: ProjectMedia[] }
  | { type: "quote"; text: string }
  | { type: "spacer"; size: "s" | "m" | "l" };
```

### 6.1 Markdown 到详情数据的映射

现有 `docs/Mainproject` 中的项目 Markdown 继续作为事实来源：

| Markdown 字段/段落 | 详情字段 |
|---|---|
| `project_id` | `id` |
| 调整后的项目序号 | `number` |
| `website_display_title` | `displayTitle` |
| `website_category` | `category` |
| `short_description_en` | `intro` |
| 项目定位 / 核心叙事 | `concept`、`whatItShows` |
| 方法、职责、产出 | `role`、`deliverables` |
| hero asset | `hero` |
| 过程、视觉、结果章节 | `sections` |

不建议把整篇 Markdown 自动切段后直接渲染。每个项目的视觉节奏应人工编排为 `sections`，否则会得到机械且缺乏叙事的模板页。

### 6.2 媒体目录建议

```text
public/projects/
└─ {project-id}/
   ├─ hero.*
   └─ detail/
      ├─ 01-*.*
      ├─ 02-*.*
      └─ ...
```

编号只表达页面叙事顺序，不替代语义文件名。视频必须同时准备 poster，图片必须填写有意义的英文 alt。

## 7. 动效规范

### 7.1 从卡片进入详情

最终选择参考站式的克制淡入，不使用 FLIP。当前实现为：

1. 点击 View 时记录来源滚动位置和触发按钮；
2. 详情层在同一文档中以 `opacity: 0 → 1` 淡入；
3. 时长 0.52s，缓动为 ease-out；
4. 四角控件全过程保持静止；
5. `prefers-reduced-motion` 下取消过渡。

推荐时长：

| 动效 | 时长 | 缓动 |
|---|---:|---|
| 详情整体淡入 | 0.52s | ease-out |
| 背景切换 | 0.35–0.45s | ease |
| 图片 hover | 0.8s | ease |
| More Info | 0.45–0.6s | ease-in-out |

### 7.2 返回

- 原卡片仍可定位时，反向缩回原卡片；
- 原卡片无法可靠定位或视口发生变化时，使用淡出并直接恢复来源位置；
- 恢复滚动后再恢复焦点，避免浏览器自行滚动焦点元素造成页面跳动；
- Back 与浏览器返回必须调用同一关闭流程，不能维护两套状态。

### 7.3 滚动显现

参考站本身较克制。详情模块只使用轻微显现：

```text
opacity: 0 → 1
translateY: 24px → 0
duration: 0.7–0.9s
once: true
```

不要为每张图加入旋转、弹跳或强视差。

### 7.4 Reduced Motion

当用户启用 `prefers-reduced-motion: reduce`：

- 取消 FLIP 位移动画；
- 改用 150–200ms 透明度切换；
- 关闭图片 hover 放大；
- 手风琴直接展开或缩短到 150ms；
- 禁止自动播放非必要视频。

## 8. 视频与性能

参考页使用流媒体播放器。Mia 站可继续使用本地 MP4，但需要完成：

- `muted playsInline loop` 才允许静音自动播放；
- 用 `IntersectionObserver` 仅播放可见视频；
- 离开可视区立即暂停；
- 首帧显示 poster，避免黑屏；
- 播放失败时显示 poster 与简短 fallback，不留下纯黑大块；
- 预加载当前媒体以及下一模块的首张图片；
- 其余媒体 lazy load；
- 为图片和视频提前声明 `aspect-ratio`，避免布局跳动。

## 9. Next Project 的站内行为

`Next Project` 不应该跳出详情模式，也不应改变 URL。推荐：

1. 在当前详情容器中切换项目数据；
2. 详情滚动回顶部；
3. 播放一次精简的媒体/文字过渡；
4. 使用 `history.replaceState` 更新当前详情状态，而不是继续 push；
5. 因此用户按一次 Back 仍然回到最初的 Home 或 Work 来源位置。

如果未来需要“返回键逐个回退浏览过的项目”，再将 replace 改为 push；当前需求下不推荐。

## 10. 可访问性与交互细节

- View 是打开站内视图的操作，推荐使用 `<button>` 语义，而不是伪装成外链；
- 详情打开后，来源区域不可被 Tab 访问；
- Back 具有明确的可访问名称；
- More Info 使用原生 `<button aria-expanded>` 和可关联区域；
- 动态切换项目后更新文档标题或可访问状态提示；
- Menu 与 Ask Mia 打开时，其面板位于详情之上；
- Escape 的优先级应为：关闭 Menu/Ask → 关闭 More Info（可选）→ 关闭详情；
- 图片 alt 描述画面内容，不重复标题；
- 装饰性图像使用空 alt。

## 11. 对现有代码的预期影响

执行时预计涉及但不限于：

- `components/HomePrototype.tsx`
  - 将项目 View 接入统一详情控制器；
  - 不改变 Home 的项目布局与内容。
- `components/PageTemplate.tsx`
  - 将 Work 项目 View 接入同一控制器；
  - 不改变 Work 的现有两列布局。
- `components/RevealButton.tsx`
  - 支持站内操作模式，并保持当前 rolling text 动效；
  - 不再依赖新路由链接。
- 新增共享 `SiteChrome`、`ProjectDetailProvider`、`ProjectDetailView` 与媒体模块。
- 新增详情数据文件，并映射现有 15 个 Markdown 项目。

执行前必须按仓库 `AGENTS.md` 阅读本地 Next.js 对应版本文档，不能使用训练数据中的旧版 Next.js 约定。

## 12. 分阶段实施计划与当前进度

### 阶段 0：冻结与基线

- 记录 Home、Work 当前桌面和移动端截图；
- 冻结项目顺序、标题、图片和现有字体规范；
- 记录所有现有 hover、入场、页脚与四角按钮动效；
- 建立改造前交互清单。

### 阶段 1：共享详情架构（已完成）

- 抽取唯一 `SiteChrome`；
- 保证 Home、Work 视觉不变化；
- 验证 Menu、Theme、Ask Mia 在两页均正常。

### 阶段 2：详情状态与历史（已完成）

- 建立 Provider；
- 实现相同 URL 的 `pushState`；
- 实现 Back、浏览器返回、滚动与焦点恢复；
- 先用一个测试项目验证，不批量录入。

### 阶段 3：DUNC 布局复刻（已完成）

- 完成固定左栏与滚动右栏；
- 完成 More Info；
- 完成全宽、双列、文本、视频、Next Project 模块；
- 完成桌面和移动端断点。

### 阶段 4：动效（已完成克制淡入版本）

- 接入参考站式克制淡入；
- 恢复/统一图片 hover；
- 完成 More Info、滚动显现和退出；
- 加入 reduced-motion。

### 阶段 5：内容录入（已完成第一阶段）

- 从 15 个 Markdown 文件建立详情数据；
- 审核每个项目的英文信息；
- 审核 JPG、PNG、MP4 比例、poster、alt 与叙事顺序；
- 对资料不足的项目明确标注，不虚构项目事实。

### 阶段 6：回归与验收（已完成）

- Home 与 Work 各自逐项打开；
- 检查浏览器返回；
- 检查滚动位置和焦点；
- 检查四角控件；
- 检查视频进入/离开视口；
- 检查 1440px、1024px、835px、390px 等宽度；
- 运行构建、lint 与必要的浏览器测试。

## 13. 验收标准

只有同时满足以下条件，才算完成：

- [x] 打开详情前后地址栏字符串完全不变；
- [x] 浏览器返回一次即回到来源页面，不离开网站；
- [x] 返回后的滚动误差不超过 2px；
- [x] 键盘焦点回到原 View；
- [x] 四角按钮全程存在且没有重复；
- [x] 四角按钮的原有动效没有丢失；
- [x] 详情滚动时底层页面不滚动；
- [x] 桌面固定左栏、移动端单列行为正确；
- [x] More Info 可通过鼠标和键盘操作；
- [x] 图片 hover 为 1.05 / 800ms 的轻微放大；
- [x] 视频仅在可视时播放；
- [x] Next Project 不改变 URL，Back 仍回原来源页；
- [x] Home、Work 的原布局、项目内容和字号未被意外修改；
- [x] reduced-motion 下没有大范围位移动画；
- [x] 15 个项目均能由同一数据模型渲染。

## 14. 已确认的两个视觉选择

1. **详情字体**：详情内容区单独使用 Manrope Variable，Home、Work 与全局控件保持原字体。
2. **进入动效**：使用 0.52s 的整页克制淡入，不使用卡片扩展或强位移动画。

详细实施结果与验证记录见 [2026-11-23-project-detail-progress.md](./2026-11-23-project-detail-progress.md)。

