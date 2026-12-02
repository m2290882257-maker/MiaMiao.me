"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useModalFocus } from "@/components/site/useModalFocus";
import { ProfileAvatar } from "@/components/site/ProfileAvatar";

type Source = { id: string; title: string; route: string | null; excerpt: string };
type Feedback = "useful" | "not-useful";
type Message = {
  id: string;
  requestId?: string;
  role: "visitor" | "assistant";
  text: string;
  sources?: Source[];
  feedback?: Feedback;
  feedbackPending?: Feedback;
};
type StreamEvent =
  | { type: "meta"; requestId: string }
  | { type: "sources"; requestId: string; sources: Source[] }
  | { type: "delta"; requestId: string; text: string }
  | { type: "done"; requestId: string }
  | { type: "error"; requestId: string; message: string };

const prompts = [
  "介绍一下 Mia 的作品方向",
  "推荐几个代表项目",
  "我可以怎样联系 Mia 合作？",
];

function ArrowIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

function parseSseFrame(frame: string) {
  const data = frame
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trimStart())
    .join("\n");
  if (!data) return null;
  try { return JSON.parse(data) as StreamEvent; } catch { return null; }
}

export function AskMiaPanel({
  open,
  onClose,
  contextLabel,
}: {
  open: boolean;
  onClose: () => void;
  contextLabel: string;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [status, setStatus] = useState("");
  const [lastQuestion, setLastQuestion] = useState("");
  const [retryAvailable, setRetryAvailable] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const conversationRef = useRef<HTMLDivElement>(null);
  const sessionRef = useRef("");
  const locale = useMemo(() => typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("en") ? "en" : "zh-CN", []);
  useModalFocus({ open, dialogRef: panelRef, initialFocusRef: inputRef, onClose });

  function sessionId() {
    if (!sessionRef.current) sessionRef.current = crypto.randomUUID();
    return sessionRef.current;
  }

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    conversationRef.current?.scrollTo({ top: conversationRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  function updateAssistant(id: string, update: (message: Message) => Message) {
    setMessages((current) => current.map((message) => message.id === id ? update(message) : message));
  }

  async function ask(question: string) {
    const message = question.trim();
    if (!message || pending) return;
    const assistantId = `assistant-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const controller = new AbortController();
    abortRef.current = controller;
    setInput("");
    setStatus("");
    setRetryAvailable(false);
    setLastQuestion(message);
    setPending(true);
    setMessages((current) => [
      ...current,
      { id: `visitor-${Date.now()}`, role: "visitor", text: message },
      { id: assistantId, role: "assistant", text: "" },
    ]);

    try {
      const response = await fetch("/api/ask-mia", {
        method: "POST",
        headers: {
          Accept: "text/event-stream",
          "Content-Type": "application/json",
          "x-ask-mia-session": sessionId(),
        },
        body: JSON.stringify({ message, page: window.location.pathname + window.location.search, locale }),
        signal: controller.signal,
      });
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok || !contentType.includes("text/event-stream")) {
        const data = await response.json().catch(() => ({})) as { message?: string };
        throw new Error(data.message || "Ask Mia AI 暂时不可用。");
      }
      if (!response.body) throw new Error("Ask Mia AI 暂时不可用。");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let completed = false;
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = frames.pop() || "";
        for (const frame of frames) {
          const event = parseSseFrame(frame);
          if (!event) continue;
          if (event.type === "meta") {
            updateAssistant(assistantId, (current) => ({ ...current, requestId: event.requestId }));
          } else if (event.type === "sources") {
            updateAssistant(assistantId, (current) => ({ ...current, sources: event.sources }));
          } else if (event.type === "delta") {
            updateAssistant(assistantId, (current) => ({ ...current, text: current.text + event.text }));
          } else if (event.type === "done") {
            completed = true;
          } else if (event.type === "error") {
            throw new Error(event.message || "Ask Mia AI 暂时不可用。");
          }
        }
        if (done) break;
      }
      if (!completed) throw new Error("回答意外中断，请重试。");
    } catch (error) {
      if (controller.signal.aborted) {
        setStatus("已停止生成。你可以修改问题后重新提问。");
        setRetryAvailable(true);
      } else {
        setStatus(error instanceof Error ? error.message : "Ask Mia AI 暂时不可用。");
        setRetryAvailable(true);
        setMessages((current) => current.filter((item) => item.id !== assistantId || item.text));
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setPending(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void ask(input);
  }

  function stop() {
    abortRef.current?.abort();
  }

  async function clearSession() {
    if (clearing) return;
    abortRef.current?.abort();
    const currentSession = sessionRef.current;
    setRetryAvailable(false);
    if (!currentSession) {
      setMessages([]);
      setStatus("");
      setLastQuestion("");
      return;
    }

    setClearing(true);
    setStatus("正在清除此会话及本地改进记录…");
    try {
      const response = await fetch("/api/ask-mia/session", { method: "DELETE", headers: { "x-ask-mia-session": currentSession } });
      if (!response.ok) throw new Error("CLEAR_FAILED");
      setMessages([]);
      setStatus("会话及对应的本地改进记录已清除。");
      setLastQuestion("");
      sessionRef.current = "";
    } catch {
      setStatus("未能清除记录，请检查网络后重试。当前对话仍保留在页面中。");
    } finally {
      setClearing(false);
    }
  }

  async function sendFeedback(message: Message, feedback: Feedback) {
    if (!message.requestId || message.feedback || message.feedbackPending) return;
    setStatus("");
    setRetryAvailable(false);
    updateAssistant(message.id, (current) => ({ ...current, feedbackPending: feedback }));
    try {
      const response = await fetch("/api/ask-mia/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-ask-mia-session": sessionId() },
        body: JSON.stringify({ requestId: message.requestId, feedback }),
      });
      if (!response.ok) throw new Error("FEEDBACK_FAILED");
      updateAssistant(message.id, (current) => ({ ...current, feedback, feedbackPending: undefined }));
    } catch {
      updateAssistant(message.id, (current) => ({ ...current, feedbackPending: undefined }));
      setStatus("反馈没有提交成功，请稍后重试。");
    }
  }

  return (
    <aside className={`askPanel${open ? " isOpen" : ""}`} role="dialog" aria-modal="true" aria-hidden={!open} aria-label="Ask Mia AI" ref={panelRef} tabIndex={-1}>
      <div className="askPanelHead">
        <ProfileAvatar className="askMark" />
        <div className="askPanelActions">
          {messages.length > 0 && <button className="askClear" type="button" onClick={() => void clearSession()} disabled={pending || clearing}>{clearing ? "Clearing…" : "Clear"}</button>}
          <button type="button" onClick={onClose} aria-label="Close Ask Mia AI">×</button>
        </div>
      </div>
      <p className="overline">Ask Mia AI / {contextLabel}</p>
      <h2>What would you like to know?</h2>
      <p>我会基于 Mia 已公开并确认的内容回答。</p>

      {messages.length === 0 ? (
        <div className="promptList">
          {prompts.map((prompt) => (
            <button type="button" onClick={() => void ask(prompt)} key={prompt}>
              {prompt}<ArrowIcon />
            </button>
          ))}
        </div>
      ) : (
        <div className="askConversation" aria-live="polite" ref={conversationRef}>
          {messages.map((message) => (
            <article className={`askMessage askMessage-${message.role}`} key={message.id}>
              <span>{message.role === "assistant" ? "M" : "You"}</span>
              <p>{message.text || (pending ? "正在查看公开资料…" : "")}</p>
              {message.sources && message.sources.length > 0 && (
                <div className="askSources">
                  {message.sources.map((source) => source.route ? (
                    <a href={source.route} key={source.id}>{source.title}</a>
                  ) : <span key={source.id}>{source.title}</span>)}
                </div>
              )}
              {message.role === "assistant" && message.requestId && message.text && !pending && (
                <div className="askFeedback" aria-label="Rate this answer">
                  <button type="button" className={message.feedback === "useful" ? "isSelected" : ""} onClick={() => void sendFeedback(message, "useful")} disabled={Boolean(message.feedback || message.feedbackPending)}>{message.feedbackPending === "useful" ? "Sending…" : "Useful"}</button>
                  <button type="button" className={message.feedback === "not-useful" ? "isSelected" : ""} onClick={() => void sendFeedback(message, "not-useful")} disabled={Boolean(message.feedback || message.feedbackPending)}>{message.feedbackPending === "not-useful" ? "Sending…" : "Not useful"}</button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {status && (
        <div className="askStatus" role="status">
          <span>{status}</span>
          {retryAvailable && lastQuestion && !pending && <button type="button" onClick={() => void ask(lastQuestion)}>Retry</button>}
        </div>
      )}
      <form className="askComposer" onSubmit={submit}>
        <label className="srOnly" htmlFor={`ask-mia-${contextLabel.toLowerCase().replace(/\W+/g, "-")}`}>Ask Mia AI</label>
        <input
          ref={inputRef}
          id={`ask-mia-${contextLabel.toLowerCase().replace(/\W+/g, "-")}`}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask anything…"
          maxLength={1200}
          disabled={pending}
        />
        {pending
          ? <button type="button" className="askStop" onClick={stop} aria-label="Stop generating"><span /></button>
          : <button type="submit" disabled={!input.trim()} aria-label="Send question"><ArrowIcon /></button>}
      </form>
      <small className="askPrivacy">匿名对话可能保存 30 天用于改进。Clear 会清除此会话及对应的本地改进记录。</small>
    </aside>
  );
}
