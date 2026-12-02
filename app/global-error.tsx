"use client";

import styles from "./error-state.module.css";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className={styles.page}>
          <section className={styles.card} aria-labelledby="global-error-title">
            <p className={styles.eyebrow}>Application error</p>
            <h1 id="global-error-title">Mia&apos;s site could not start.</h1>
            <p>Retry once. If the problem continues, return after the site has recovered.</p>
            <div className={styles.actions}>
              <button type="button" onClick={reset}>Try again</button>
              <a href="/">Reload home</a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
