# Ask Mia AI 实施进展

> 更新日期：2026-12-03
> 当前阶段：开发顺序第 1‑10 步进入最终回归；硅基流动凭据、模型连接、真实问答与人格端到端验收均已通过。

## 第 1、2 步：稳定契约、知识边界与检索评测

- 回答和错误均带服务端 `requestId`，并返回 `X-Ask-Mia-Request-Id`。
- `knowledge/manifest.json` 是唯一公开索引入口；未确认、非公开或非 Markdown 文档不会进入模型上下文。
- Gatherly 的两份已确认 Markdown 已入库；2 个 HTML 和 8 个 SVG 只做路径、大小与 SHA-256 审计。
- 检索器支持项目编号、别名、强短语、页面上下文和意图排序；当前 50 条检索用例 Top-1 与 Recall@3 均为 100%。

## 第 3 步：流式 Provider 与共享 UI

- 硅基流动 provider 已收口到统一 `AskMiaProvider`，使用 Chat Completions 流式 SSE。
- 后端对外只暴露稳定内部事件：`meta`、`sources`、`delta`、`done`、`error`；同时保留 JSON 回退路径。
- Ask Mia 面板已实现逐字追加、停止生成、重试、来源展示、有用/无用反馈和清除会话。
- 系统提示、API Key、凭据和内部配置请求会在调用模型之前被拦截。
- 联系方式已收口为 `content/contact.ts`：页面默认展示 `hello@miamiao.design`，悬停展示并点击复制 `2290882257@qq.com`，Agent 合作回答直接使用真实邮箱。

## 第 4 步：日志、隐私、成本与安全评测

- 开发环境提供 30 天 TTL 的本地 JSONL 适配器，仅保存回答质量所需的最小字段。
- 会话 ID 在入库前做 SHA-256 单向哈希；不保存 IP、User-Agent、API Key、Authorization 头或凭据。
- 被安全策略拦截的问题不记录问题和回答正文。
- 已接入日预算、月预算、速率限制、提供商熔断与自动恢复。当前安全默认为 ¥3/日、¥30/月。
- 成本估算使用保守的高峰计价；供应商 usage 仅用于本次成本和总量计算。
- 新增可执行的安全与流解析评测：8 条敏感/注入用例、3 条良性用例、4 条 SSE 解析用例、5 处邮箱一致性检查。
- 本地清除会话和回答反馈 API 已完成；生产环境数据库适配器仍等待阿里云产品选型。

## 验证结果

| 检查 | 结果 |
| --- | --- |
| 知识索引 | 通过：54 documents / 67 chunks / 10 audited assets |
| JSONL 结构 | 通过：88 cases |
| 检索排序 | 通过：80/80 Top-1；80/80 Recall@3 |
| 人格契约 | 通过：`style-only`、源 SHA-256 一致、12 组禁用表达 |
| 安全、SSE 与邮箱一致性 | 通过：8 + 3 + 4 + 5 项 |
| 硅基流动连接 | 通过：`siliconflow / deepseek-ai/DeepSeek-V4.1-Flash / ready` |
| 真实问答 | 通过：live 5/5，平均约 3.0 秒 |
| 人格问答 | 通过：persona 5/5，平均约 3.3 秒 |
| TypeScript | 通过 |
| Next.js 生产构建 | 通过：17 个静态页面；Ask Mia 主路由、反馈、检索、会话和凭据管理 API 均生成 |
| 浏览器实测 | Home 与 Work 页尾复制成功；敏感凭据请求正确拒答；面板显示反馈与 Clear；控制台无 error/warn |

Windows 下旧构建目录可能被已运行的 Next 进程锁住并出现 `EPERM`。本轮停止旧预览进程后重新生产构建，完整通过；该问题与 Agent 逻辑无关。

## 当前可用边界

- 不配置 API Key 也能构建索引、运行检索/安全评测和验证安全拒答。
- 硅基流动 Key 已由 Mia 自行存入 Windows Credential Manager，连接与真实问答均通过；Key 不曾进入聊天、源码、Markdown、报告或日志。
- 本地 JSONL 仍只用于开发；生产会话、预算与限流使用本机 Redis，脱敏运行日志进入 journald，API Key 由 systemd credential 提供。
- 未建立详细 dossier 的项目角色、贡献和结果仍必须逐项确认；索引不会补写缺失事实。

## 本轮完成：第 05、06 步架构

- 设置页把“已安全保存”与“模型连接已验证”分开，避免把存入 Key 误当成提供商已可用。
- 新增仅本地可用的连接验证 API，使用同源与 CSRF 检查，仅返回脱敏状态。
- 硅基流动健康检查会验证 `/v1/models?sub_type=chat` 中是否存在 `deepseek-ai/DeepSeek-V4.1-Flash`。
- 新增 5 条真实问答用例与 `npm run eval:ask-mia:live`，覆盖 Gatherly、合作、未确认角色、英文、SSE、来源与禁止表达。
- 评测脚本只访问本地 Ask Mia API，不读取或输出密钥；报告写入 `evals/ask-mia/reports/live-latest.json`。
- 修复 `127.0.0.1` 页面被 Next.js 内部 `localhost` 主机名误判为跨站请求的问题；同源校验现在基于真实 `Host` 与 `Origin`。
- CSRF token 改为每个开发服务器进程稳定、不可预测的值，避免 React 开发模式重复请求互相覆盖；Cookie 改为 `HttpOnly + SameSite=Strict`。
- 凭据接口增加请求类型、请求体大小、Key 长度和脱敏错误码；UI 不再把所有错误误报成“请确认 127.0.0.1”，并会在每次保存尝试后清空输入框。
- 新增 `npm run smoke:ask-mia:credentials`，只使用必然被拒绝的短测试值验证 loopback、同源与 CSRF 门禁，不接触真实 Key。

## 下一开发顺序

1. 依据后续真实访问量观察延迟、输出长度、预算与熔断阈值，无数据时不继续过度调参。
2. 购买 ECS 与域名后，按 `docs/2026-12-02-production-deployment-plan.md` 完成 Nginx、systemd、Redis 与 HTTPS 的真实链路验收。
3. 只有当长尾或跨语言检索评测下降时，才测试低价 embedding；当前结果不支持立即增加这项成本。

## 本轮完成：第 07、08 步

### 07｜人格运行时契约

- 已将 `knowledge/style/Mia Agent.md` 编译成 `knowledge/style/mia-agent-runtime.json`，范围固定为 `style-only`，不具备事实权威。
- 运行时人格要求 Ask Mia 以第三人称介绍 Mia，先直接回答，再给 1–3 条相关依据；语气亲和、克制、自然，避免履历堆砌、夸张评价和模板化转折。
- 人格示例不会进入检索，也不能作为事实证据；系统提示明确规定事实来源与公开边界优先于语气。
- 新增 SHA-256 契约检查。`Mia Agent.md` 有任何变化时，若未经过审阅并同步运行时契约，`predev`、`prebuild` 和知识索引构建都会失败。
- API、SSE、设置页和匿名日志新增 `personaVersion`，便于把真实回答追溯到具体人格版本。

### 08｜真实项目知识与人格评测

- 将已由 Mia 确认并允许公开的《A Glimpse of Ming｜见大明》项目主体与 5 个 AIGC 实践案例加入唯一公开清单。
- 未把原始对话、分镜源文件、HTML、SVG 或当时的待审项目加入模型上下文；Mist Canvas 后于 2026-12-03 经确认并在第 10 步接入。
- 知识库版本升级为 `2026-12-02.2`，当前索引为 9 documents / 17 chunks / 10 audited assets。
- 检索集增加《见大明》概览、Mia 角色、工具、角色一致性和音乐结构用例；55/55 Top-1 与 55/55 Recall@3 均通过。

## 本轮完成：第 09 步主要项目知识库

- 将 SURBABEL、Gait Planet、FireLocator、Gardenie 和 Where Birds Meet Us 的 confirmed/public 交付包从嵌套归档整理到统一项目目录。
- `manifest.json` 使用 `project_bundles` 共享项目 ID、路由、别名和公开状态；原始材料、内部审核、保密训练数据及未授权团队细节不进入索引。
- Mist Canvas 与 Sinking Net 在第 09 步仍未进入 Agent 上下文；两者后于 2026-12-03 经确认并在第 10 步接入。
- 新增 15 条项目细节检索用例，知识索引和检索评测结果见上表。
- 新增 5 条真实模型人格用例与 `npm run eval:ask-mia:persona`，检查来源、第三人称、最多 3 个来源、直接开场、禁用表达及人格版本。
- 在线人格评测已执行：硅基流动连接 `ready`，live 5/5 与 persona 5/5 均通过，平均响应约 3.0–3.3 秒。

## 本轮完成：第 10 步 Mist Canvas 与 Sinking Net

- Mia 已于 2026-12-03 确认两个项目可公开接入；知识库版本升级为 `2026-12-03.2`。
- Mist Canvas 以 5 份 canonical 文档覆盖项目概览、开发历史、工程实践、审美判断和协作方法。
- Sinking Net 以 6 份 canonical 文档覆盖项目概览、创作阐述、AIGC 实践、创作判断时间线、可复用方法和审美判断。
- 原始聊天、DOCX、HTML、图片、历史版本和审核草稿未进入模型上下文；Sinking Net 的团队人数、正式职责、个人工具归属、发行与奖项继续保持未声明。
- 当前索引为 54 documents / 67 chunks / 10 audited assets；88 条结构用例、80/80 检索用例、安全回归、类型检查与 standalone 构建均已通过。

## 2026-12-02｜硅基流动提供商修正

- 根因：旧实现把硅基流动 Key 发往 DeepSeek 官方 `api.deepseek.com`，不同平台的鉴权系统互不通用，因此合法 Key 被误报为无效。
- 修正：默认 provider 改为 `siliconflow`，基础地址改为 `https://api.siliconflow.cn/v1`，模型改为 `deepseek-ai/DeepSeek-V4.1-Flash`。
- 请求协议改为 `POST /chat/completions`，使用 `messages`、`max_tokens`、`enable_thinking: false` 和 `[DONE]` 终止的 SSE。
- 连接验证改为硅基流动 `/models?sub_type=chat`；已使用现有 Windows 凭据完成脱敏验证，返回 `status: ready`。
- 真实 usage 包含输入、缓存命中、输出与总 token；成本按当前日间价格 ¥2/M 输入、¥0.04/M 缓存、¥8/M 输出估算。
