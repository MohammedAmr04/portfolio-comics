import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <a className={styles.brand} href="#top"><span aria-hidden="true">M</span><span>THE CURIOUS<br />MULTIVERSE</span></a>
      <p>Made with curiosity in Cairo, Egypt.</p>
      <a className={styles.back} href="#top">BACK TO TOP ↑</a>
    </footer>
  );
}
