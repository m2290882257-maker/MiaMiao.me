"use client";

import { useEffect, useRef, useState } from "react";
import { ViewportVideo } from "@/components/site/ViewportVideo";
import data from "@/content/ming-evaluation.json";
import styles from "./report.module.css";

const clips = data.cases;
const axes = Object.keys(data.axes) as (keyof typeof data.axes)[];
const count = clips.length;
const pad = (value: number) => String(value).padStart(2, "0");

function point(i: number, radius: number) {
  const angle = 2 * Math.PI * i / axes.length;
  return [180 + radius * Math.sin(angle), 132 - radius * Math.cos(angle)]
    .map(n => Math.round(n * 100) / 100);
}

function polygon(values: number[]) {
  return values.map((value, i) => point(i, value * 24).join(",")).join(" ");
}

function Scorecard({ clip }: { clip: typeof clips[number] }) {
  return (
    <section className={styles.card} aria-label="十维评分">
      <div className={styles.legend}>
        <span>本片</span><span>本批中位数</span><span>0 – 4 分</span>
      </div>
      <svg viewBox="0 0 360 264" role="img" aria-label={axes.map(a => data.axes[a] + clip.scores[a] + " 分").join("，")}>
        {[1, 2, 3, 4].map(n => <polygon key={n} points={polygon(axes.map(() => n))} fill="none" stroke="var(--line)" />)}
        {axes.map((axis, i) => {
          const [x, y] = point(i, 96);
          const [tx, ty] = point(i, 109);
          return <g key={axis}>
            <line x1="180" y1="132" x2={x} y2={y} stroke="var(--line)" />
            <text x={tx} y={ty + 4} fill="var(--ink)" fontSize="13" fontWeight="600"
              textAnchor={tx === 180 ? "middle" : tx > 180 ? "start" : "end"}>
              {axis} {data.axes[axis]} {clip.scores[axis]}
            </text>
          </g>;
        })}
        <polygon points={polygon(axes.map(a => data.median[a]))} fill="none" stroke="var(--median)" strokeWidth="1.5" strokeDasharray="4 3" />
        <polygon points={polygon(axes.map(a => clip.scores[a]))} stroke="var(--accent)" strokeWidth="2" fill="var(--accent)" fillOpacity=".12" />
        {axes.map((axis, i) => {
          const [x,y] = point(i, clip.scores[axis] * 24);
          return <circle key={axis} cx={x} cy={y} r="3" fill="var(--accent)" stroke="var(--page)" />;
        })}
      </svg>
      <dl className={styles.scores}>
        <div><dt>美学均分</dt><dd>{clip.aesthetic_100.toFixed(1)} <small>/ 100</small></dd></div>
        <div><dt>任务加权参考</dt><dd>{clip.task_100.toFixed(1)} <small>/ 100</small></dd></div>
      </dl>
      <h3>镜头判断</h3><p>{clip.notes[0]}{clip.notes[1]}</p>
      <h3>选片与复测</h3><p>{clip.notes[2]}</p>
      <details>
        <summary>评分说明</summary>
        <p>本片美学均分为 {clip.aesthetic_4.toFixed(1)} / 4。百分制取 A1–A7 原始均值乘 25。V1 镜头与动态、G1 生成结构、C1 意图适配分列。</p>
        <p>虚线为原批次 14 条人工评鉴的中位数，本页收录其中 13 条。任务参考分按 VisionReward 视频题权映射至 A1、A2、A3、A5、V1、G1、C1，C1 约占 44.9%。两分并列，不相加。</p>
        <p>参考分未经本批偏好数据校准，未运行 VisionReward 或 VBench 模型。分数对应原片和原始目标，改写效果尚待复测。</p>
      </details>
    </section>
  );
}

function cleanStart(text: string) {
  return text.replace(/^[\s，。、；：！？,.;:!?]+/, "");
}

function Paragraph({ text, blockHeading }: { text: string; blockHeading: boolean }) {
  text = cleanStart(text);
  const label = text.match(/^(原始prompt|改写prompt)：/);
  const split = text.indexOf("｜");
  if (split > 0 && split < 5) return <p className={styles.step}><strong>{text.slice(0, split)}</strong>{cleanStart(text.slice(split + 1))}</p>;
  if (label) return <p><strong>{label[1]}</strong>{cleanStart(text.slice(label[0].length))}</p>;
  const parts = text.split("**");
  if (blockHeading && !parts[0] && parts.length >= 3) parts[2] = cleanStart(parts[2]);
  return <p>{parts.map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}</p>;
}

export function MingEvaluation() {
  const [index, setIndex] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const clip = clips[index];
  const asset = "/reports/ming/" + clip.id.toLowerCase();
  const position = pad(index + 1) + " / " + count;

  useEffect(() => {
    const id = new URLSearchParams(location.search).get("clip");
    const initial = clips.findIndex(c => c.id === id);
    if (initial > 0) setIndex(initial);
  }, []);

  function show(next: number) {
    next = (next + count) % count;
    const url = new URL(location.href);
    url.searchParams.set("clip", clips[next].id);
    window.history.replaceState(null, "", url);
    setIndex(next);
    scroller.current?.scrollTo(0, 0);
  }

  function back() {
    if (document.referrer.startsWith(location.origin + "/") && history.length > 1) history.back();
    else location.href = "/about#reports";
  }

  function arrow(direction: number) {
    const next = (index + direction + count) % count;
    const label = (direction < 0 ? "上一条" : "下一条") + " · " + clips[next].title;
    return (
      <button type="button" aria-label={label} title={label} onClick={() => show(next)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d={direction < 0 ? "M20 12H4m7-7-7 7 7 7" : "M4 12h16m-7-7 7 7-7 7"} />
        </svg>
      </button>
    );
  }

  return (
    <article className={"projectDetailLayer " + styles.report} lang="zh-CN">
      <div className="projectDetailScroller" ref={scroller}>
        <div className={"projectDetailGrid " + styles.grid}>
          <aside key={clip.id} className={"projectDetailAside " + styles.aside}>
            <button className="projectDetailBack" type="button" onClick={back}>Back</button>
            <p className="projectDetailEyebrow">14 / Video Evaluation</p>
            <h1>A Glimpse of Ming</h1>
            <div className={styles.selector} aria-live="polite">
              <span>{position}</span>
              <select aria-label="选择评测片段" value={index} onChange={e => show(Number(e.target.value))}>
                {clips.map((c, i) => <option key={c.id} value={i}>{c.id} · {c.title}</option>)}
              </select>
            </div>
            <Scorecard clip={clip} />
          </aside>
          <div className={"projectDetailNarrative " + styles.main}>
            <ViewportVideo key={clip.id} src={asset + ".mp4"} className={styles.video} ariaLabel={clip.id + " " + clip.title} controls threshold={0.45} />
            <div className={styles.caption}><span>{clip.group}　/　{clip.id}</span><span>{clip.title}</span></div>
            {([
              ["J", "判断", [clip.judgement]],
              ["C", "归因", clip.reason],
              ["D", "决策", clip.decision],
            ] as const).map(([code, title, lines]) => (
              <section className={styles.section} key={code}>
                <h2><span>{code}</span>{title}</h2>
                <div>{lines.map((line, i) => <Paragraph key={i} text={line} blockHeading={code !== "J"} />)}</div>
              </section>
            ))}
            <a href={asset + ".png"} target="_blank" rel="noreferrer" className={styles.still}>
              <img src={asset + ".png"} loading="lazy" alt={clip.title + " · 原始画面与生成记录（在新窗口查看大图）"} />
            </a>
            <nav className={styles.bottom} aria-label="底部翻页">
              {arrow(-1)}<span>{position}</span>{arrow(1)}
            </nav>
          </div>
        </div>
      </div>
      <nav className={styles.floating} aria-label="快速翻页">{arrow(-1)}{arrow(1)}</nav>
    </article>
  );
}
