# Mia Miao — Personal Portfolio

Mia Miao 的个人作品集网站，展示设计、影像、数字产品和创意技术实践。

当前仓库包含正式页面内容、项目档案、响应式交互，以及基于公开确认资料回答的 Ask Mia AI。本地与生产环境的密钥和日志策略彼此隔离。

## 当前状态

- Home 完整页面
- Work、About、Awards、Travel、Photos、Tools 页面
- Light / Dark Theme
- 固定 Menu、主题切换、Ask Mia AI 控制
- Spotlight 全局搜索与键盘导航
- Split Button 与 Reveal Button 动效
- GSAP 页面进入与滚动动画
- 视频视口播放管理
- View Transition 渐进增强
- Reduced Motion 降级
- 桌面与移动响应式布局

Music 页面、鼠标图片轨迹和 WebGL Hero 图片隧道当前不在产品范围内。

## 技术栈

- Next.js 16
- React 19
- TypeScript 5
- GSAP 3 / `@gsap/react`
- Geist / Geist Mono
- 原生 CSS Custom Properties
- pnpm

## 本地运行

建议使用 Node.js 20+ 和 pnpm。

```bash
pnpm install
pnpm preview
```

固定预览地址：

```text
http://127.0.0.1:3000/
```

Windows 可以直接双击项目根目录的 `OPEN_PREVIEW.cmd`。它不依赖全局安装的 `pnpm`，会自动寻找系统 Node.js 或 Codex 自带运行环境，启动后台预览并打开浏览器。启动窗口关闭后网站仍可访问，保存代码后浏览器会继续通过 Fast Refresh 自动更新。需要停止时双击 `STOP_PREVIEW.cmd`；需要检查状态时双击 `CHECK_PREVIEW.cmd`。

启动器优先使用 `127.0.0.1:3000`。如果 3000 被其他程序占用，会自动尝试 3001–3010，并直接打开实际地址。请以浏览器自动打开的地址或 `.preview/preview.url` 为准。

本地运行状态写入 `.preview/`：

```text
.preview/server.json         # 后台服务状态、PID 和实际端口
.preview/server.pid          # 兼容记录的服务 PID
.preview/preview.url         # 当前实际预览地址
.preview/next-cache/         # 与普通构建隔离的开发缓存
.preview/next-dev.log        # 标准日志
.preview/next-dev.error.log  # 错误日志
```

常用命令：

```bash
pnpm dev          # 前台开发，固定使用 127.0.0.1:3000
pnpm preview      # 后台启动稳定预览
pnpm preview:open # 启动并在默认浏览器打开
pnpm preview:stop # 停止由启动器管理的预览
pnpm preview:status # 查看预览状态与实际地址
pnpm typecheck     # TypeScript 检查
pnpm build         # 生产构建
pnpm build:standalone # 生成可直接部署的 standalone 目录
pnpm start         # 启动生产构建
```

生产部署已收敛为单台 ECS 上的 Nginx + systemd + Next.js standalone + loopback-only Redis。仓库只提供非敏感模板，实际 API Key 必须由 systemd credentials 挂载。完整顺序与验收见 `docs/2026-12-02-production-deployment-plan.md`。

## Ask Mia AI：本地保存 API Key（初次使用）

API Key 可以理解为“调用模型服务的密码”。不要把它发到聊天、截图、Markdown、`.env`、Git，也不要直接写进网页代码。

### 为什么必须通过本地开发服务器打开

浏览器网页不能直接操作 Windows 凭据管理器，所以这里分成三层：

```text
你本人输入 Key
  → 浏览器中的本机设置页（127.0.0.1）
  → 本机 Node/Next.js 开发服务器
  → 当前 Windows 用户的凭据管理器
```

`127.0.0.1` 代表“这台电脑自己”。点击“保存”时，Key 只从本机浏览器交给本机服务器，然后通过 Windows Credential API 写入兼容凭据槽 `MiaPortfolio/DeepSeekApiKey`。槽位名称沿用旧版，但其中保存的是硅基流动 Key；它不会在这一步发送给硅基流动，也不会写入浏览器存储或项目文件。

生产网站和普通静态文件没有权限写入你电脑的凭据管理器，因此 `/settings/ask-mia` 只在 `next dev` 的本机 loopback 地址开放。推荐双击 `OPEN_PREVIEW.cmd`，以它实际打开的地址为准；不要手工混用 `localhost` 和 `127.0.0.1` 的标签页。

### “保存”和“验证”有什么区别

1. **保存到 Windows 凭据管理器**：只做本机保存，不访问模型服务。
2. **验证硅基流动连接**：读取已保存的 Key，并由本机服务器请求硅基流动 `/v1/models?sub_type=chat`，确认 Key 和 `deepseek-ai/DeepSeek-V4.1-Flash` 是否可用。
3. **真实问答**：只把访客问题和检索到的少量公开知识片段发给模型；不会发送完整知识库，更不会把 Key 放进提示词。

### 正确操作

1. 双击 `OPEN_PREVIEW.cmd`。
2. 打开 <http://127.0.0.1:3000/settings/ask-mia>；如果启动器选择了其他端口，以 `.preview/preview.url` 为准。
3. 从硅基流动控制台复制完整 Key，粘贴进密码框。
4. 点击“保存到 Windows 凭据管理器”。无论成功或失败，输入框都会被清空，避免 Key 长时间留在页面上。
5. 看到“凭据：已安全保存”后，再点击“验证硅基流动连接”。

### 常见提示

| 页面提示 | 大白话解释 | 处理方式 |
|---|---|---|
| 页面地址与本地服务器地址不一致 | 同一个网站被 `localhost` 和 `127.0.0.1` 两种地址混着打开，安全校验拒绝了请求 | 关闭重复页面，从 `OPEN_PREVIEW.cmd` 重新打开 |
| 本地安全令牌已失效 | 页面停留太久或开发服务器重启，旧页面的防伪令牌过期 | 刷新页面后重新输入 |
| Key 格式不完整 | 输入为空、复制不完整或长度异常 | 回硅基流动控制台重新复制，不要把 Key 发给别人 |
| 硅基流动未接受该 Key | Key 不是硅基流动签发、已失效或账号权限异常 | 在硅基流动控制台检查；不要把 Key 发到聊天 |
| Windows 凭据管理器暂时不可用 | 本机服务器能收到请求，但 Windows 安全存储写入失败 | 重启本地预览；仍失败时只提供错误提示，不提供 Key |
| 该入口只在本机开发模式可用 | 打开的是生产版、静态文件或错误端口 | 用 `OPEN_PREVIEW.cmd` 启动 |

安全门禁可以用不含真实 Key 的命令回归测试：

```bash
pnpm smoke:ask-mia:credentials
```

该测试只发送过短的 `test` 值来确认它会被安全拒绝，不读、不写、不打印真实 Key，也不会访问 DeepSeek。

### 人格与知识库回归

`knowledge/style/Mia Agent.md` 是风格源规范，运行时只使用经过审阅的 `mia-agent-runtime.json`。它只控制语气、回答结构与第三人称称谓，不能提供任何关于 Mia 的事实。公开事实仍只来自 `knowledge/manifest.json` 登记的 confirmed/public Markdown。

```bash
npm run build:ask-mia-index          # 校验人格契约并重建公开知识索引
npm run eval:ask-mia:retrieval       # 离线检索回归，不需要 Key
npm run eval:ask-mia:persona         # 真实人格回答回归，需要已保存并验证的 Key
```

设置页会同时显示 Knowledge 与 Persona 版本。评测报告只保存回答摘要、引用 ID 和检查结果，不会读取或写出 API Key。

## 页面路由

| 页面 | 路由 | 当前内容 |
|---|---|---|
| Home | `/` | Hero、项目 Mosaic、Now、Photo Reel、Footer |
| Work | `/work` | 项目卡片与视频视口示例 |
| About | `/about` | Profile、Experience、Features、Speaking、Writing |
| Awards | `/awards` | 奖项网格 |
| Travel | `/travel` | Upcoming 与 Visited 地点卡 |
| Photos | `/photos` | 摄影网格 |
| Tools | `/tools` | 工具目录 |

## 项目结构

```text
app/
├─ page.tsx
├─ [slug]/page.tsx
├─ globals.css
└─ layout.tsx

components/
├─ HomePrototype.tsx
├─ PageTemplate.tsx
├─ SplitButton.tsx
├─ RevealButton.tsx
├─ ask-mia/
├─ project-detail/
└─ site/

content/
├─ site-content.ts
└─ page-templates.ts

docs/
├─ 2026-11-15-progress-review.md
└─ prompt-and-workflow-playbook.md
```

## 组件边界

### SplitButton

用于 Hero CTA、Menu 和 Ask Mia AI。

- Disc 与 Pill 横向交换位置。
- 600ms 动画。
- 500ms 逐字滚动，18ms 字符交错。
- 连接层为 14×14px 的短黏连。

### RevealButton

用于卡片级行动提示。

- 默认只显示右侧圆形箭头。
- Hover 父卡片时从右向左展开 View / Read / Get。
- Home、Work、About、Travel、Tools 使用。
- Awards 与 Photos 明确不使用。

## 内容维护

首页数据位于：

```text
content/site-content.ts
```

页面模板数据位于：

```text
content/page-templates.ts
```

内容更新应优先修改 `content/` 和 `knowledge/public/` 中的权威数据，不要在页面组件里复制业务内容。Ask Mia 的公开知识修改还需遵循 `knowledge/README.md` 的确认与重建流程。

## 设计与交互原则

1. 内容优先于技术效果。
2. 高成本动效必须先通过单点实验。
3. 同功能组件必须共享实现。
4. 桌面 Hover 必须有键盘 Focus 等价状态。
5. 移动端和 Reduced Motion 必须有清晰降级。
6. 用户确认前不批量推广视觉修改。
7. 不复制参考网站的姓名、文案、图片或品牌资产。

## 验证

提交前至少运行：

```bash
pnpm typecheck
git diff --check
```

视觉修改还需要在本地浏览器检查：

- 目标桌面视口
- 831px 左右的窄视口
- 移动端断点
- 默认、Hover、Focus、打开和关闭状态
- Reduced Motion
- 未被纳入修改范围的页面

## 文档

- [2026-11-15 产品与工程复盘](docs/2026-11-15-progress-review.md)
- [Prompt 与 Workflow Playbook](docs/prompt-and-workflow-playbook.md)

## Git 状态说明

今天已有四个阶段检查点：

```text
a9a6062  阶段 A / B：首页与基础系统
e2abaa0  阶段 C：页面模板
c579d4b  阶段 D：高级动效
d8a4ba3  移除鼠标图片轨迹
```

当前工作区还包含未提交的后续校准：WebGL 移除、菜单修复、共享按钮、Reveal Button 与本文档。完成视觉确认后，应建立新的 Git 检查点。

## 下一阶段

1. 完成本轮视觉确认并提交当前工作区。
2. 提供并替换真实内容。
3. 确定每张卡片的真实目标链接。
4. 接入真实媒体并完成性能测试。
5. 确定 Ask Mia AI 的产品边界与数据来源。
6. 增加自动化视觉回归与关键交互测试。

