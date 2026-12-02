# Tools 与作品媒体调整进展（2026-11-23）

## 本轮完成

### Canalways 详情页

- 将 `docs/Mainproject/02_Canalways/Canalways.jpg` 固定为详情页第一张封面。
- 原本位于首屏的设计展板继续保留，并顺延为详情内容中的第二张媒体。
- 同步脚本增加项目级封面优先规则，后续重新同步素材时不会丢失这一顺序。

当前媒体顺序：

1. `Canalways.jpg` → `/project-details/02/01.jpg`
2. `1.jpg` → `/project-details/02/02.jpg`
3. `2.jpg` → `/project-details/02/03.jpg`
4. `3.jpg` → `/project-details/02/04.jpg`

### Work 卡片视频

- Mist Canvas 与 Gatherly 视频保留原有视觉和布局。
- 视频改为显式 `autoplay + muted + loop + playsinline`。
- 可视区监听从单一阈值改为多阈值监听，卡片进入可视区后更稳定地恢复播放。
- 增加页面可见性处理：切换标签页时暂停，返回页面并处于可视区时恢复。
- 保留 reduced-motion 用户偏好，不对关闭动效的用户强制播放。

### Tools 页面

Tools 已改为独立的数据模型和分组组件，分类如下：

- Used often
- Creativity
- Coding
- Artificial intelligence
- Browsers
- Management
- Other

当前工具：Figma、Spline、VS Code、GitHub、GSAP、Codex、Arc、Linear、Are.na。`Used often` 是常用工具置顶集合，其余分类为完整目录。

### 参考站完整工具扩充

已继续对照参考站 Tools 页面，将其 40 个应用全部纳入本站目录，并保留本站已有的 Codex 与 Are.na。当前共有 42 个独立工具：

- Creativity：8
- Coding：6
- Artificial intelligence：4（参考站 3 个 + Codex）
- Browsers：4
- Management：14
- Other：6（参考站 5 个 + Are.na）

`Used often` 仍为 4 个常用工具的置顶镜像，因此页面实际渲染 46 张卡片，但数据源中没有重复工具记录。

## 图标方案

采用本地托管，避免生产站依赖第三方热链：

1. 优先使用 Simple Icons 的品牌 SVG；
2. Simple Icons 缺失时，使用品牌官网 favicon、应用图标或官方媒体资源；
3. 所有资源写入 `public/tools/icons/`，页面只引用本地路径；
4. 新增工具时先确认品牌使用规范和资源许可，再加入 `content/tools.ts`；
5. 若仍无官方资产，才使用站内统一的文字缩写占位，不从未知图标站抓取。

## 代码结构

- `content/tools.ts`：工具资料、分类、图标、链接和卡片色彩的单一数据源。
- `components/ToolsContent.tsx`：Tools 专属分组渲染组件。
- `components/PageTemplate.tsx`：只负责页面骨架与 Tools 分支，不重复维护工具数据。
- `scripts/sync-project-details.ps1`：项目媒体同步与项目级首图规则。
- `public/tools/icons/`：自托管工具图标。

## 验证

- TypeScript：`tsc --noEmit`
- 差异检查：`git diff --check`
- 媒体同步：`scripts/sync-project-details.ps1`
- 浏览器检查：Tools 分组、图标加载、Canalways 首图及 Work 视频播放状态。
