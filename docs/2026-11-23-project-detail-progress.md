# 站内作品详情模式实施进展

> 日期：2026-11-23  
> 状态：第一阶段已实现并通过构建、桌面端与移动端验证  
> 参考：`docs/project-detail-dunc-reference-guide.md`

## 已完成结果

- Home 与 Work 的 `View` 已接入同一套站内作品详情系统。
- 打开详情不会进入新网址，地址栏保持来源页 `/` 或 `/work`。
- 详情内容区单独使用本地 Manrope Variable；原网站字体与四角控件均未被覆盖。
- 进入详情采用参考站式 0.52s 克制淡入，并支持 `prefers-reduced-motion`。
- 桌面端为固定左侧摘要、右侧滚动媒体；移动端自动切换单列。
- 四个固定控件在详情打开时继续存在并可操作。
- 详情 `Back`、浏览器返回键和 Escape 共用同一关闭逻辑。
- 返回后恢复来源页精确滚动位置，并将焦点还给原来的 `View` 按钮。
- `More Info` 使用原生 `details` 结构，支持鼠标与键盘。
- `Next Project` 在详情内部切换项目，不改变 URL；浏览器返回一次仍回到最初来源页。
- 15 个项目均可由同一数据模型渲染。

## 媒体同步

- 来源：`docs/Mainproject`，保持原文件不变。
- 已处理：15 个项目，共 105 个媒体文件。
- 顺序规则：每个项目先 MP4，再按自然数字顺序排列 JPG、JPEG、PNG、WEBP。
- 输出：`public/project-details/{01..15}/`。
- 图片统一转换为适合网页的 JPEG，最长边不超过 2200px，质量 84。
- MP4 当前保留原始编码与画质，避免未经确认的有损转码。
- 结构清单由 `content/project-media.generated.json` 自动生成。

重新同步命令：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/sync-project-details.ps1
```

或：

```powershell
npm run sync:project-details
```

## 架构说明

```text
docs/Mainproject
  ↓ scripts/sync-project-details.ps1
content/project-media.generated.json
  ↓ content/project-details.ts
components/project-detail/useProjectDetail.ts
  ↓
components/project-detail/ProjectDetailView.tsx
  ↙                                  ↘
HomePrototype                         PageTemplate / Work
```

- `project-details.ts` 负责把生成的媒体清单与现有 Work 项目标题、类别和英文简介合并。
- `useProjectDetail.ts` 只管理打开、关闭、历史记录、滚动锁定、焦点恢复和 Next Project。
- `ProjectDetailView.tsx` 只负责详情布局、媒体渲染、More Info 与可视区视频播放。
- Home 与 Work 不复制详情逻辑，只传入来源页标识和作品编号。
- `RevealButton` 同时支持普通链接与站内操作按钮，并保留原有滚动文字动效。

该拆分把事实数据、交互状态和视图渲染分离，避免将 15 个项目写成 15 份页面或把所有逻辑堆在 Home/Work 组件中。

## 验证记录

- TypeScript：`tsc --noEmit` 通过。
- 生产构建：Next.js 16 构建通过，10/10 静态页面生成成功。
- 本地服务：`http://127.0.0.1:3000/work` 返回 HTTP 200。
- Work 桌面端：打开 Sinking Net，首个媒体为视频，Manrope 字体与淡入动画生效。
- Work 返回：详情关闭后恢复 `scrollY = 1428`，焦点回到 `View: Sinking Net`，URL 未改变。
- Home 桌面端：Gatherly 首媒体为视频；More Info 可展开；Next Project 切换到 XIYOUJI 后回到详情顶部。
- 浏览器返回：从 Next Project 状态一次返回 Home，并恢复 `View: Gatherly` 焦点。
- 移动端：390 × 844 验证为单列，四角控件仍可见，媒体与文字没有横向溢出。

## 本阶段保留与后续建议

1. 当前详情文案使用已有英文卡片摘要和 Markdown frontmatter 中的事实字段，没有虚构新的项目经历。
2. 媒体叙事已按“视频优先、图片随后”的资料顺序生成；若需要更强的案例故事，可在下一阶段为个别项目人工编排章节。
3. 当前详情媒体输出约 633 MB，主要来自原始 MP4。图片已完成网页尺寸优化；正式部署前建议为视频单独制作 H.264 1080p/WebM 网页版和 poster，以降低首访流量。
4. 按当前需求不提供可分享的详情独立 URL；这是同一文档内的详情模式。

## 2026-11-23 内容增量

- Gardenie 详情已同步新增的 `G02.png`–`G13.png`，现有主视觉仍作为首张，新增图片按自然数字顺序排列。
- SURBABEL 的 `6.交互植物特效.png` 已加入媒体同步排除规则，不再进入详情清单。
- 同步脚本会清理输出目录中不再被清单引用的旧文件，避免隐藏媒体继续占用空间；源资料不会被删除。
- 生成清单固定写为 UTF-8 无 BOM，避免 Windows PowerShell 5.1 写入 BOM 后触发 Next.js `invalid JSON` 构建错误。

## 主要文件

- `components/project-detail/ProjectDetailView.tsx`
- `components/project-detail/useProjectDetail.ts`
- `content/project-details.ts`
- `content/project-media.generated.json`
- `scripts/sync-project-details.ps1`
- `app/fonts/manrope/Manrope-Variable.ttf`
- `app/globals.css`
- `components/HomePrototype.tsx`
- `components/PageTemplate.tsx`
- `components/RevealButton.tsx`
