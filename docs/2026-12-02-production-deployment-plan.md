# MiaMiao.me 生产部署方案

> 决策日期：2026-12-02  
> 状态：应用侧适配已落地，等待阿里云账号与域名资源开通后部署

## 1. 结论

选择阿里云 Function Compute 3.0 Web Function（Node.js Custom Runtime）运行 Next.js `standalone` 服务。应用只依赖两个外部服务：

- KMS Secrets Manager：保存硅基流动 API Key 和 Tair 连接串。
- Tair for Redis：保存跨实例限流、预算、熔断和 30 天匿名会话。

Function Compute 的 stdout/stderr 进入 SLS，只写请求 ID、状态、延迟、成本与引用数，不写问题、回答、IP、凭据或认证头。当前不引入 RDS，因为现有数据没有复杂关系查询需求。

## 2. 责任边界

| 问题 | 负责层 | 落地方式 |
| --- | --- | --- |
| 模型密钥 | KMS | FC RAM 角色以最小权限读取指定 Secret，应用内存缓存 5 分钟 |
| 限流、预算、熔断 | Tair | Redis 原子计数器和 TTL，多实例共享 |
| 匿名会话 | Tair | 按会话哈希分组，整键 TTL 30 天，用户可立即删除 |
| 运行日志 | SLS | FC 自动采集结构化 stdout/stderr，不收集对话原文 |
| 客户端 IP | CDN/ALB + 应用 | 只有 `ASK_MIA_TRUST_PROXY=true` 时解析指定头；CDN 用 `ali-cdn-real-ip`，仅 ALB 用 `x-forwarded-for` |
| CSP 及通用安全头 | 应用 | `next.config.ts` 是唯一定义处，避免 CDN 重复覆盖 |
| HTTPS/HSTS、WAF、边缘缓存 | CDN/ALB | 与域名和证书一起配置，不在本地开发环境强制 |

## 3. 生产配置

FC 环境只保存非敏感配置：

```dotenv
NODE_ENV=production
HOSTNAME=0.0.0.0
PORT=9000
ALIYUN_REGION_ID=cn-hangzhou
ASK_MIA_CREDENTIAL_SOURCE=aliyun-kms
ALIYUN_KMS_SILICONFLOW_SECRET_NAME=mia-portfolio/siliconflow-api-key
ALIYUN_KMS_REDIS_SECRET_NAME=mia-portfolio/redis-url
ASK_MIA_RUNTIME_STORE=redis
ASK_MIA_LOGGING_ENABLED=true
ASK_MIA_TRUST_PROXY=true
ASK_MIA_CLIENT_IP_HEADER=ali-cdn-real-ip
```

KMS 中创建两个 Generic Secret：

```text
mia-portfolio/siliconflow-api-key  -> 纯 API Key
mia-portfolio/redis-url            -> rediss://user:password@private-host:port
```

不在 FC 环境变量、GitHub Secrets 以外的 CI 输出、镜像、Markdown 或 SLS 中存放密钥值。

## 4. 云端建设顺序

1. 在同一地域创建 VPC、vSwitch、Tair 和 KMS Secret。
2. 创建 FC RAM 角色，只授权读取两个 Secret 与访问所需 VPC。
3. 构建 `pnpm build:standalone`，把 `.next/standalone` 作为 Web Function 代码包，启动命令为 `node server.js`。
4. FC 绑定 VPC、vSwitch 与安全组，仅通过 Tair 私网端点访问状态库。
5. 启用 SLS，为 `ask_mia_state_error`、5xx 率、P95 延迟和预算拒绝创建告警。
6. 域名就绪后再加 CDN/WAF/ALB 与 HTTPS，然后开启可信代理头解析。

## 5. GitHub 与 PR 策略

- `C:\Users\22908\Documents\ChatGPT\Mia的个人网站` 是唯一开发工作副本。
- GitHub 空仓库先建立第一阶段稳定基线 `main`。
- 第二阶段改动使用 `codex/phase-2-deployment` 分支并通过 PR 合并。
- `D:\Codex_Projects\MiaMiao.me` 只在远端建立后重新拉取验收，不与开发目录双向复制。
- 提交前排除 `.env*`、`.data/`、`.next/`、原片备份、临时日志和任何密钥。

## 6. 验收方法

### 代码与构建

- `pnpm check`
- `pnpm build:standalone`
- `GET /api/health` 返回 `200 {"status":"ok"}`
- 站点首页响应含 CSP、`nosniff`、Referrer Policy 和 Permissions Policy

### 密钥与状态

- 删除 FC RAM 角色的 KMS 权限后，Ask Mia 应返回脱敏的 503，日志不含 Secret 值。
- 启动两个实例连续请求，限流计数、日/月预算和熔断状态保持一致。
- 用户点击“清除本会话”后，对应 Redis 会话键立即删除；未主动删除的键在 30 天后自动过期。

### 网络与日志

- 未开启 `ASK_MIA_TRUST_PROXY` 时，伪造 `X-Forwarded-For` 不改变限流身份。
- 开启可信代理后，CDN 使用 `ali-cdn-real-ip`；仅 ALB 时使用 `x-forwarded-for`。
- SSE 回答可逐块到达，CDN/ALB 不缓冲 `text/event-stream`。
- SLS 能按 request ID 检索状态和延迟，无问题原文、回答原文、IP、Cookie、Authorization 或密钥。
