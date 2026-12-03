# Ask Mia AI Knowledge Base

这个目录是 Ask Mia AI 的可审计知识库。网页代码负责展示，知识库负责回答事实；两者通过构建脚本同步，不让模型直接扫描整个仓库。

## 目录

```text
knowledge/
  manifest.json
  style/
    Mia Agent.md
    mia-agent-runtime.json
  public/
    profile.md
    collaboration.md
    site-map.md
    current-site-content.md
    projects/project-index.md
    projects/06-surbabel/*.md
    projects/07-gait-planet/*.md
    projects/08-firelocator/*.md
    projects/10-gatherly/
      10-gatherly.md
      gatherly-engineering-cases.md
      *.html
      *.svg
    projects/11-mist-canvas/*.md
    projects/12-gardenie/*.md
    projects/13-where-birds-meet-us/*.md
    projects/14-A_Glimpse_of_Ming_Archive_v0.3/
      14-a-glimpse-of-ming.md
      aigc-practice-cases.md
    projects/15-sinking-net/*.md
  intake/
    role-contribution-template.md
    new-chat-starter.md
    manual-confirmation-checklist.md
    chatgpt-project-setup.md
```

`manifest.json` 支持普通文档和 `project_bundles`。普通文档适合全站资料；项目包把同一项目的 overview、研究、产品决策、技术、案例和 Agent 问答共享绑定到同一项目 ID、路由与别名，避免在每个文件重复元数据。

当前已进入公开检索的详细项目包：SURBABEL（06）、Gait Planet（07）、FireLocator（08）、Gatherly（10）、Mist Canvas（11）、Gardenie（12）、Where Birds Meet Us（13）、A Glimpse of Ming（14）与 Sinking Net（15）。Mist Canvas 与 Sinking Net 已于 2026-12-03 确认公开；仍未确认的团队人数、正式职责、发行与量化结果不会被补写。归档文件不会因为位于 `public/projects` 目录就自动进入模型上下文。

## 简单工作流

1. 在独立聊天中复制 `intake/new-chat-starter.md` 的提示词。
2. 每次只讨论一个项目，并用 `role-contribution-template.md` 记录。
3. Mia 明确确认且允许公开后，才写入 `public/projects/`。
4. 更新 `manifest.json` 的版本，以及普通文档或 `project_bundles` 登记。
5. 运行知识库构建与检索评测；通过后才让 Agent 使用新内容。

```powershell
npm run build:ask-mia-index
npm run eval:ask-mia:validate
npm run eval:ask-mia:retrieval
npm run eval:ask-mia:persona:contract
```

检索评测的合格线为 Top-1 至少 95%、Recall@3 为 100%；任一不满足时命令会以失败状态退出。

`manifest.json` 是公开知识入口的唯一清单。只有清单中登记、同时带有
`status: confirmed` 和 `visibility: public` 的 Markdown 才会进入模型检索。

`style/Mia Agent.md` 只定义表达方式，不是事实来源。运行时只读取经人工编译的
`style/mia-agent-runtime.json`；构建会核对源文件 SHA-256，源规范发生变化但运行时契约未同步时会直接失败。
人格示例中出现的项目名、角色或评价都不会自动进入事实知识库。

人工确认状态统一维护在 `intake/manual-confirmation-checklist.md`；如果要在 ChatGPT 新项目中长期整理内容，使用 `intake/chatgpt-project-setup.md`。

## 内容规则

- `public/` 只放确认可公开的事实。
- 不根据作品画面、文件名或常识推断 Mia 的角色和贡献。
- 英文作品名保持网站中的 canonical spelling。
- 不在任何 Markdown 中存放 API Key、身份证件、电话、私人地址或账号凭据。
- 发生冲突时，以 Mia 最近一次明确确认的内容为准，并保留更新时间。
- 人格层只能改变语气、结构和称谓；事实边界、公开状态和引用始终由 `manifest.json` 中的文档决定。

## 可视化附件规则

- Markdown 是发送给模型的权威文本；HTML 和 SVG 只作为可审计的支持材料。
- HTML/SVG 必须登记在 `manifest.json` 的 `supporting_assets` 中，并在构建时完成路径、扩展名、安全结构和 SHA-256 校验。
- 原始 HTML、CSS、SVG 标记和内嵌 Base64 图片不会进入模型上下文，避免无关代码挤占 token 或把页面内容误当成指令。
- 图解中需要被 Agent 回答的事实必须同步写入已确认的 Markdown；视觉附件用于复核来源与表达，不替代事实文本。

