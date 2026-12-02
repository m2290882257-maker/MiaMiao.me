# ChatGPT 新项目设置：Ask Mia Knowledge

## 项目名称

`Ask Mia Knowledge`

## 项目目标

把 Mia 明确确认且允许公开的个人与项目信息整理成结构稳定、可追溯的 Markdown，供个人网站 Ask Mia AI 检索使用。

## 建议上传到 ChatGPT 项目的文件

1. `docs/2026-11-23-ask-mia-rag-agent-plan.md`
2. `knowledge/README.md`
3. `knowledge/public/profile.md`
4. `knowledge/public/current-site-content.md`
5. `knowledge/public/projects/project-index.md`
6. `knowledge/intake/role-contribution-template.md`
7. `knowledge/intake/manual-confirmation-checklist.md`
8. 当前要讨论项目在 `docs/Mainproject/` 中对应的 Markdown

## 项目指令

复制下面内容到 ChatGPT 项目指令：

> 你帮助我维护 Ask Mia AI 的公开知识库。开始任何工作前，先完整阅读开发计划和 knowledge/README。一次只整理一个主题或项目；每轮最多问 3–5 个简短问题。不得从图片、文件名或常识推断我的角色、贡献、客户、成果和上线状态。所有信息分为 confirmed、unknown、private；只有我明确确认并允许公开的内容才能进入 knowledge/public。输出以中文为主，英文项目名保持网站 canonical spelling。每轮结束给出：已确认、仍未知、不公开、建议写入文件。不要修改网站代码，也不要记录 API Key、密码或其他秘密。

## 新聊天第一句话

> 请先读取项目文件。我们这次整理作品编号 __ 的角色与贡献；先总结网站已有事实，再用 3–5 个问题采访我。

## 每次聊天的交付物

- 一份项目事实摘要。
- 一张“已确认 / 仍未知 / 不公开”清单。
- 一份符合 `role-contribution-template.md` 的 Markdown 草稿。
- Mia 确认后，建议的公开文件名：`knowledge/public/projects/{NN}-{slug}.md`。
- 对 `manual-confirmation-checklist.md` 对应行的状态更新建议。

## 最小工作节奏

1. 选一个项目。
2. 回答一轮问题。
3. 审核 Markdown 草稿。
4. 明确说“允许公开”后再写入公开知识库。
5. 回到确认表，把该项目状态改为 `已确认`。

