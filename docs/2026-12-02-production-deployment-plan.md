# MiaMiao.me 生产部署方案

> 决策更新：2026-12-03
> 状态：以阿里云 ECS 99 元计划为主方案；应用侧单机部署适配完成，等待购买服务器与域名后上线

## 1. 收敛结论

首期使用一台杭州地域 2 核 2 GiB ECS（99 元计划）运行全部必要服务：

```text
Internet
  -> Nginx（80/443、Let's Encrypt、反向代理）
  -> Next.js standalone（127.0.0.1:3000，systemd）
  -> Redis（127.0.0.1:6379，限流、预算、熔断、30 天匿名会话）
```

不引入 Docker、RDS、Tair、KMS、SLS、函数计算、ALB、WAF 或 CDN。当前流量与数据规模不需要这些服务；以后只有在单机容量或可靠性数据证明需要时再拆分。若 99 元 ECS 无法购买，轻量应用服务器可使用完全相同的软件结构作为备选。

域名购买时，在可备案且续费价格透明的注册商中选择当时总价最低的 `.cn`。不要为首年促销牺牲续费成本，也不要在确认可注册前把域名写死进配置。HTTPS 使用免费的 Let's Encrypt/Certbot，当前不购买商业证书。

## 2. 责任边界

| 问题 | 负责层 | 首期落地 |
| --- | --- | --- |
| 模型 API Key | systemd credentials | 加密凭据文件由 systemd 挂载到只对服务可见的 `/run/credentials` |
| 限流、预算、熔断与匿名会话 | 本机 Redis | 只监听 loopback，AOF 每秒落盘，应用复用现有 Redis adapter |
| 运行日志 | systemd-journald | 仅记录脱敏结构化 stdout/stderr；不记录问题、回答、IP、Cookie 或凭据 |
| 真实客户端 IP | Nginx + 应用 | Nginx 覆盖 `X-Forwarded-For` 为直连地址，应用仅信任该头 |
| CSP 与通用安全头 | Next.js | `next.config.ts` 为唯一定义处 |
| HTTPS | Nginx + Certbot | 域名完成备案、DNS 生效后签发并自动续期 |
| 大视频流量 | 暂不新增服务 | 上线监测流量；3 Mbps 成为瓶颈时只把 MP4 迁到 OSS |

## 3. 仓库中的部署基线

- `deploy/systemd/mia-portfolio.service`：Node 服务、资源上限、凭据挂载与优雅停止。
- `deploy/systemd/runtime.env.example`：仅非敏感生产配置。
- `deploy/nginx/miamiao.conf`：loopback 反代、可信 IP 头与 Ask Mia SSE 禁止缓冲。
- `deploy/redis/mia-portfolio.conf`：本机 Redis 的持久化与内存上限。

API Key 不得写入仓库、环境变量示例、GitHub Actions 输出或日志。服务器上使用 Ubuntu 24.04 LTS，并通过 `systemd-creds encrypt` 生成 `/etc/credstore.encrypted/mia-portfolio-siliconflow`；明文只在交互输入期间存在。

## 4. 建设顺序

### 代码阶段（现在）

1. [x] 合并单机 ECS 架构 PR。
2. [x] 本地执行 `pnpm check` 和 `pnpm build:standalone`。
3. [x] 整理主要项目知识库，冻结 knowledge version，并通过结构、检索与安全回归。

### 资源阶段（购买后）

4. 优先购买杭州地域 ECS 99 元计划；不可得时购买符合预算的轻量应用服务器。
5. 选择当时购买价与续费价合计最低的可备案 `.cn`，完成实名认证与备案。
6. 安装 Node.js、pnpm、Nginx、Redis、Certbot；创建无登录权限的 `mia` 系统用户。
7. 把 `.next/standalone` 部署到 `/opt/mia/releases/<commit>`，再以 `/opt/mia/current` 软链接切换版本。
8. 安装仓库中的 systemd、Nginx、Redis 配置；创建加密凭据并启动服务。
9. 域名备案与 DNS 生效后签发证书，验证自动续期，再开放公网 HTTPS。

### 运行阶段

10. 首周观察内存、磁盘、3 Mbps 出口、5xx、P95 延迟、模型费用和 Redis AOF 大小。
11. 只有视频流量实际成为瓶颈时增加 OSS；只有需要多实例时才评估托管 Redis、集中日志或负载均衡。

## 5. 服务器配置要点

`/etc/mia-portfolio/runtime.env` 从仓库示例复制，只包含非敏感值。生产 API Key 通过下列交互式流程创建，命令行和文档中都不出现真实值：

```bash
sudo install -d -m 0700 /etc/credstore.encrypted
sudo systemd-creds encrypt --name=siliconflow-api-key - /etc/credstore.encrypted/mia-portfolio-siliconflow
```

Redis 配置由主配置显式包含：

```text
include /etc/redis/redis.conf.d/mia-portfolio.conf
```

安全组只开放 `22`（限制为管理员来源）、`80` 和 `443`；`3000` 与 `6379` 不对公网开放。SSH 登录使用密钥，禁用密码与 root 远程登录。

## 6. 验收方法

### 代码与构建

- `pnpm check` 通过。
- `pnpm build:standalone` 通过，`.next/standalone/server.js`、`public/` 和 `.next/static/` 齐全。
- `GET /api/health` 返回 `200 {"status":"ok"}`。

### 服务与安全

- `ss -lntp` 显示公网仅有 `22/80/443`，Node 与 Redis 只监听 `127.0.0.1`。
- 服务能从 systemd credential 读取 Key；移除凭据后 Ask Mia 返回脱敏的 503，日志不含 Key。
- 伪造客户端 `X-Forwarded-For` 不影响限流身份，Nginx 会覆盖该头。
- Ask Mia SSE 逐块到达，响应含 `X-Accel-Buffering: no`。
- 页面响应含 CSP、`nosniff`、Referrer Policy 与 Permissions Policy。
- 清除会话后对应 Redis 键立即删除，未清除会话在 30 天后过期。
- `journalctl -u mia-portfolio` 中没有问题原文、回答原文、IP、Cookie、Authorization 或凭据。

### 上线与回滚

- `certbot renew --dry-run` 通过，HTTP 自动跳转 HTTPS。
- 新版本通过 `/api/health` 后才切换 `/opt/mia/current`；失败时把软链接切回上一 release 并重启服务。
- 记录首周出口带宽；视频导致持续满带宽时，把 MP4 单独迁移到 OSS，不先改应用数据架构。
