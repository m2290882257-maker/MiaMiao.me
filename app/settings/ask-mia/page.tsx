import { notFound } from "next/navigation";
import { CredentialSettings } from "@/components/ask-mia/CredentialSettings";
import styles from "./settings.module.css";

export const metadata = {
  title: "Ask Mia AI Settings — Local only",
};

export default function AskMiaSettingsPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <p className={styles.eyebrow}>LOCAL SETTINGS / ASK MIA AI</p>
        <h1>Connect the model locally.</h1>
        <p className={styles.intro}>
          这个入口只在本地开发环境显示。API Key 会由服务器写入当前 Windows 用户的凭据管理器。
        </p>
        <div className={styles.stageGrid}>
          <section>
            <span>05</span>
            <h2>保存与验证</h2>
            <p>保存后再主动验证硅基流动连接，两个状态分开显示。</p>
          </section>
          <section>
            <span>06</span>
            <h2>真实问答评测</h2>
            <p>连接成功后运行 <code>npm run eval:ask-mia:live</code>，生成不含密钥的评测报告。</p>
          </section>
        </div>
        <CredentialSettings />
        <a className={styles.back} href="/">返回个人网站</a>
      </div>
    </main>
  );
}

