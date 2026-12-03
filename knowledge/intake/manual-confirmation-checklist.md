# Ask Mia AI 人工确认与资源清单

> 这是可直接编辑的工作表。建议把“状态”依次改为：`待处理` → `已提供` → `已确认`；不希望公开的内容标记为 `不公开`。  
> **不要把 API Key、密码或身份证件粘贴到此表、聊天或 Git。**

## A. 必须由 Mia 确认的全局信息

| ID | 类型 | 需要确认或提供的内容 | 当前暂定值 | Mia 的操作 | 状态 | 备注 / 最终决定 | 写入位置 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| G-01 | 预算 | Ask Mia AI 每日预算上限 | ¥3/日安全默认值 | ¥3/日 ¥30/月上限 | 已确认 |  | 开发计划与生产配置 |
| G-02 | 隐私 | 匿名对话保留期 | 30 天 | 确认或修改天数 | 已确认 |  | 开发计划、隐私提示 |
| G-03 | 隐私 | 是否允许访客清除本会话 | 建议允许 | 确认 | 已确认 |  | Ask Mia UI |
| G-04 | 语气 | 中文回答的个人语气样本 | 亲和、克制、有重点 | 提供system prompt、正向语料和负向语料 | 已确认 |  | `C:\Users\22908\Documents\ChatGPT\Mia的个人网站\knowledge\style\Mia Agent.md` |
| G-05 | 边界 | 明确不希望 Agent 回答的话题 | 仅有通用隐私边界 | 罗列禁答主题 | 待提供 |  | guardrails / policy |
| G-06 | 合作 | 合作问题唯一入口 | `2290882257@qq.com` | 页面默认显示 `hello@miamiao.design`，悬停显示并点击复制真实邮箱；Agent 直接提供真实邮箱 | 已确认 | 2026-12-02 再次确认 | collaboration.md / `content/contact.ts` |
| G-07 | 生产 | 阿里云运行产品 | ECS 99 元计划优先，轻量应用服务器备选 | 购买时确认套餐可用 | 已确认 | 单机 Nginx + Next.js + Redis | 部署文档 |
| G-08 | 生产 | 匿名日志存储 | 本机 Redis 保存 30 天会话；journald 只保存脱敏运行日志 | 上线后观察容量 | 已确认 | 首期不引入数据库或 SLS | state / logging adapter |
| G-09 | 生产 | 硅基流动密钥 | systemd 加密 credential | 仅在服务器交互输入，勿粘贴到聊天 | 已确认 | 不使用付费 KMS | systemd service |
| G-10 | 模型 | 硅基流动 API Key | Windows 凭据已配置，连接验证通过 | 无需在文档或聊天提供 Key | 已确认 | 模型 `deepseek-ai/DeepSeek-V4.1-Flash` | Windows 凭据管理器 |

## B. 项目角色与贡献

| ID | No. | 项目 | 当前已确认 | 需要 Mia 补充 | 可公开？ | 状态 | 目标文件 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P-15 | 15 | Sinking Net | 项目事实、创作判断、AIGC 实践与方法 | 团队人数、正式职责、个人工具归属、发行与奖项 | 是（已确认资料） | 已确认 | `knowledge/public/projects/15-sinking-net/` |
| P-14 | 14 | A Glimpse of Ming | 独立创作、全流程职责、工具与五个实践 Case | 无 | 是 | 已确认 | `knowledge/public/projects/14-A_Glimpse_of_Ming_Archive_v0.3/` |
| P-13 | 13 | Where Birds Meet Us | 个人贡献周期、14 条制作、42 条对位、AIGC 与 UE5 实践 | 团队专项公开范围 | 是（个人贡献） | 已确认 | `knowledge/public/projects/13-where-birds-meet-us/` |
| P-12 | 12 | Gardenie | 队长、双端产品与服务系统、BRD、样机、奖项 | 样机具体联调范围 | 部分公开（合作方匿名） | 已确认 | `knowledge/public/projects/12-gardenie/` |
| P-11 | 11 | Mist Canvas | 完成状态、创意与体验职责、开发过程、工程案例、协作方法 | Codex 具体提交归属、量化指标与发布链接 | 是（已确认资料） | 已确认 | `knowledge/public/projects/11-mist-canvas/` |
| P-10 | 10 | Gatherly | 名称、类别、公开摘要 | 角色、负责范围、过程、工具、结果、团队边界 | 待确认 | 待处理 | `knowledge/public/projects/10-gatherly.md` |
| P-09 | 09 | XIYOUJI | 名称、类别、公开摘要 | 角色、负责范围、过程、工具、结果、团队边界 | 待确认 | 待处理 | `knowledge/public/projects/09-xiyouji.md` |
| P-08 | 08 | FireLocator | 队长、研究、UI、概念与逻辑、服务方案及界面 | 工程验证、上线与量化效果 | 是 | 已确认 | `knowledge/public/projects/08-firelocator/` |
| P-07 | 07 | Gait Planet | 技术与交互推导、产品策划、研究、模型与原型边界 | 模型类别、指标与部署状态 | 是（训练数据保密） | 已确认 | `knowledge/public/projects/07-gait-planet/` |
| P-06 | 06 | SURBABEL | 两阶段组长和游戏策划、MR 机制、Unity 与 AIGC 实践 | 具体关卡实装及展览细节 | 是 | 已确认 | `knowledge/public/projects/06-surbabel/` |
| P-05 | 05 | Where We Belong | 名称、类别、公开摘要 | 角色、负责范围、过程、工具、结果、团队边界 | 待确认 | 待处理 | `knowledge/public/projects/05-where-we-belong.md` |
| P-04 | 04 | Car Chase | 名称、类别、公开摘要 | 角色、负责范围、过程、工具、结果、团队边界 | 待确认 | 待处理 | `knowledge/public/projects/04-car-chase.md` |
| P-03 | 03 | The Last Dance | 名称、类别、公开摘要 | 角色、负责范围、过程、工具、结果、团队边界 | 待确认 | 待处理 | `knowledge/public/projects/03-the-last-dance.md` |
| P-02 | 02 | Canalways | 名称、类别、公开摘要 | 角色、负责范围、过程、工具、结果、团队边界 | 待确认 | 待处理 | `knowledge/public/projects/02-canalways.md` |
| P-01 | 01 | Paprika · Dream Kaleidoscope | 名称、类别、公开摘要 | 角色、负责范围、过程、工具、结果、团队边界 | 待确认 | 待处理 | `knowledge/public/projects/01-paprika-dream-kaleidoscope.md` |

## C. 需要人工上传或整理的资料

| ID | 资料 | 建议格式 | 上传位置 | 是否必需 | 状态 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| R-01 | Mia 个人语气样本 | 1 个 Markdown，3–10 段 | `knowledge/intake/mia-writing-samples.md` | 推荐 | 待上传 | 可来自介绍、邮件或项目说明，先移除隐私 |
| R-02 | 项目角色与贡献 | 每项目 1 个 Markdown | 独立聊天按模板生成 | 必需 | 待整理 | 一次处理一个项目 |
| R-03 | 可公开履历 | Markdown | `knowledge/intake/career-timeline.md` | 可选 | 待决定 | 教育、实习、工作、展览等 |
| R-04 | Awards 精确结构化清单 | Markdown / CSV | `knowledge/intake/awards-review.md` | 推荐 | 待复核 | 确认中文名、英文名、奖项、日期、关联项目 |
| R-05 | Reports 链接与标题 | Markdown | `knowledge/intake/reports.md` | 可选 | 待整理 | 只放允许公开的链接 |
| R-06 | Tools 使用程度 | Markdown 表格 | `knowledge/intake/tools-proficiency.md` | 可选 | 待确认 | 区分“使用过”和“熟练使用” |
| R-07 | Travel 日期 | Markdown 表格 | `knowledge/intake/travel-dates.md` | 可选 | 待确认 | 不记得的日期保持年份或区间 |
| R-08 | 额外知识库文档 | Markdown | `knowledge/intake/inbox/` | 按需 | 持续补充 | 公开前需人工确认 |

## D. 本轮已自动完成，无需 Mia 提供信息

| ID | 已完成项 | 状态 | 验证方式 |
| --- | --- | --- | --- |
| A-01 | 公开 Markdown 构建索引 | 已完成 | `npm run build:ask-mia-index` |
| A-02 | 本地关键词 / 别名 / 编号检索 | 已完成 | 开发环境检索调试 API |
| A-03 | 硅基流动 provider 适配层 | 已完成 | Chat Completions SSE + `/models` 健康检查 |
| A-04 | 输入校验、隐私与密钥问题拦截 | 已完成首版 | 类型检查与策略用例 |
| A-05 | 请求速率限制 | 已完成首版 | 20 次 / 5 分钟 / 匿名标识 |
| A-06 | Windows Credential Manager 读写桥接 | 已完成 | 本地设置页人工输入后验证 |
| A-07 | 全站共享 Ask Mia 面板 | 已完成首版 | Home 与模板页共用组件 |
| A-08 | 生产 systemd credential 接口边界 | 已完成 | 移除凭据后返回脱敏 503 |
| A-09 | Chat Completions SSE 流式回答、停止与重试 | 已完成 | 流解析评测 + 真实模型检查 |
| A-10 | 有用/无用反馈与清除会话 | 已完成 | 反馈与会话 API |
| A-11 | 30 天 TTL、预算和熔断 | 已完成 Redis 生产适配 | 自动评测；服务器上线后验证本机 Redis |
| A-12 | 统一合作邮箱显示、复制与 Agent 规则 | 已完成 | Home / Work 浏览器复制实测 + 邮箱一致性评测 |
| A-13 | 本地凭据与硅基流动连接状态分离 | 已完成 | 连接状态 `ready` |
| A-14 | 真实模型 SSE 端到端评测脚本 | 已完成 | live 5/5；persona 5/5 |

