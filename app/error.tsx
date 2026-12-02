"use client";

import { useEffect } from "react";
import styles from "./error-state.module.css";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Route rendering failed", error.digest ?? error.name);
  }, [error]);

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="error-title">
        <p className={styles.eyebrow}>Something went wrong</p>
        <h1 id="error-title">The page needs another try.</h1>
        <p>Your current address is unchanged. Retry the page, or return home if the problem continues.</p>
        <div className={styles.actions}>
          <button type="button" onClick={reset}>Try again</button>
          <a href="/">Back home</a>
        </div>
      </section>
    </main>
  );
}
