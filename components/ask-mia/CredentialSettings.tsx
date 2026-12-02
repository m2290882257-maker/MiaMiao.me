"use client";

import { FormEvent, useEffect, useState } from "react";

type CredentialMetadata = {
  provider: string;
  model: string;
  knowledgeVersion: string;
  personaVersion: string;
};

type VerificationResult = {
  ok: boolean;
  status: string;
  provider?: string;
  model?: string;
};

type ApiError = { error?: string };

async function responseError(response: Response) {
  const data = await response.json().catch(() => null) as ApiError | null;
  return data?.error || `HTTP_${response.status}`;
}

function credentialErrorMessage(code: string) {
  if (code === "LOCAL_ORIGIN_MISMATCH") {
    return "安全校验未通过：页面地址与本地服务器地址不一致。请关闭重复页面，再从 OPEN_PREVIEW.cmd 打开的地址重新进入。";
  }
  if (code === "CSRF_TOKEN_INVALID") {
    return "本地安全令牌已失效。请刷新此页面，重新输入 Key 后再保存。";
  }
  if (code === "INVALID_API_KEY") {
    return "Key 格式不完整。请从硅基流动控制台重新完整复制；不要把 Key 发到聊天。";
  }
  if (code === "CREDENTIAL_STORE_UNAVAILABLE") {
    return "Windows 凭据管理器暂时不可用。请确认当前是普通 Windows 用户会话，并重新启动本地预览。";
  }
  if (code === "REQUEST_TOO_LARGE") return "输入内容异常过长，已被安全拦截。";
  if (code === "HTTP_404") return "该入口只在本机开发模式可用。请用 OPEN_PREVIEW.cmd 打开，而不是生产版网站。";
  return "保存失败，但 Key 没有写入源码或浏览器存储。请刷新页面后重试。";
}

function verificationMessage(result: VerificationResult) {
  if (result.ok) return `连接正常：硅基流动 / ${result.model}`;
  if (result.status === "authentication_failed") return "连接失败：硅基流动未接受该 Key，请检查它是否来自硅基流动控制台且仍然有效。";
  if (result.status === "rate_limited") return "硅基流动暂时限流，请稍后再验证。";
  if (result.status === "model_unavailable") return "Key 可访问硅基流动，但当前账号暂时不可用 deepseek-ai/DeepSeek-V4.1-Flash。";
  if (result.status === "configuration_required") return "尚未在 Windows 凭据管理器中保存 API Key。";
  return "暂时无法连接硅基流动，请检查网络后重试。";
}

export function CredentialSettings() {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [metadata, setMetadata] = useState<CredentialMetadata | null>(null);
  const [verification, setVerification] = useState<VerificationResult | null>(null);
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function refresh() {
    const response = await fetch("/api/admin/ask-mia/credentials", { cache: "no-store" });
    if (!response.ok) throw new Error("Settings are unavailable.");
    const data = await response.json() as { configured: boolean; csrfToken: string } & CredentialMetadata;
    setConfigured(data.configured);
    setCsrfToken(data.csrfToken);
    setMetadata({ provider: data.provider, model: data.model, knowledgeVersion: data.knowledgeVersion, personaVersion: data.personaVersion });
  }

  useEffect(() => {
    refresh().catch(() => setMessage("无法读取 Windows 凭据状态。"));
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const input = form.elements.namedItem("siliconflow-api-key") as HTMLInputElement | null;
    const apiKey = input?.value.trim() || "";
    if (input) input.value = "";
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/ask-mia/credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-ask-mia-csrf": csrfToken },
        body: JSON.stringify({ apiKey }),
      });
      if (!response.ok) throw new Error(await responseError(response));
      setConfigured(true);
      setVerification(null);
      setMessage("API Key 已安全写入 Windows 凭据管理器。请主动点击“验证硅基流动连接”完成检查。");
    } catch (error) {
      const code = error instanceof Error ? error.message : "UNKNOWN";
      setMessage(`${credentialErrorMessage(code)} 为了安全，输入框已清空。`);
    } finally {
      setPending(false);
    }
  }

  async function verify() {
    setPending(true);
    setMessage("");
    setVerification(null);
    try {
      const response = await fetch("/api/admin/ask-mia/verify", {
        method: "POST",
        headers: { "x-ask-mia-csrf": csrfToken },
      });
      const data = await response.json() as VerificationResult;
      setVerification(data);
      setMessage(verificationMessage(data));
    } catch {
      setVerification({ ok: false, status: "unavailable" });
      setMessage("暂时无法完成连接验证，请确认本地预览仍在运行。");
    } finally {
      setPending(false);
    }
  }

  async function remove() {
    if (!window.confirm("确认从 Windows 凭据管理器删除 Ask Mia AI 的 API Key？")) return;
    setPending(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/ask-mia/credentials", {
        method: "DELETE",
        headers: { "x-ask-mia-csrf": csrfToken },
      });
      if (!response.ok) throw new Error();
      setConfigured(false);
      setVerification(null);
      setMessage("API Key 已删除。");
    } catch {
      setMessage("删除失败，请稍后重试。");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="credentialCard">
      <div className="credentialReadiness" aria-live="polite">
        <p className="credentialStatus">
          凭据：{configured === null ? "正在检查…" : configured ? "已安全保存" : "尚未配置"}
        </p>
        <p className={`credentialStatus ${verification?.ok ? "isReady" : ""}`}>
          模型连接：{verification?.ok ? "已验证" : "待验证"}
        </p>
      </div>
      {metadata && (
        <dl className="credentialMetadata">
          <div><dt>Provider</dt><dd>{metadata.provider}</dd></div>
          <div><dt>Model</dt><dd>{metadata.model}</dd></div>
          <div><dt>Knowledge</dt><dd>{metadata.knowledgeVersion}</dd></div>
          <div><dt>Persona</dt><dd>{metadata.personaVersion}</dd></div>
        </dl>
      )}
      <form onSubmit={save}>
        <label htmlFor="siliconflow-api-key">硅基流动 API Key</label>
        <input
          id="siliconflow-api-key"
          name="siliconflow-api-key"
          type="password"
          autoComplete="off"
          spellCheck={false}
          placeholder="输入后仅发送至本地服务器"
          required
        />
        <div className="credentialActions">
          <button type="submit" disabled={pending || !csrfToken}>{pending ? "处理中…" : "保存到 Windows 凭据管理器"}</button>
          <button type="button" className="secondary" disabled={pending || !configured || !csrfToken} onClick={verify}>验证硅基流动连接</button>
          <button type="button" className="secondary" disabled={pending || !configured} onClick={remove}>删除</button>
        </div>
      </form>
      {message && <p className={verification?.ok ? "credentialMessage isReady" : "credentialMessage"} role="status">{message}</p>}
      <small>“保存”只会把 Key 从这个本机页面交给本机 Node 服务器，再写入当前 Windows 用户的凭据管理器；不会访问硅基流动。只有你主动点击“验证”时，本地服务器才会使用已保存的 Key 请求硅基流动模型列表。Key 不会写入浏览器存储、源码、Markdown、日志或 Git。</small>
    </section>
  );
}
