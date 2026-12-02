import styles from "./error-state.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="not-found-title">
        <p className={styles.eyebrow}>404 / Not found</p>
        <h1 id="not-found-title">This page wandered off.</h1>
        <p>The address may have changed, or the page may no longer be part of Mia&apos;s portfolio.</p>
        <div className={styles.actions}>
          <a href="/">Back home</a>
          <a href="/work">Explore work</a>
        </div>
      </section>
    </main>
  );
}
