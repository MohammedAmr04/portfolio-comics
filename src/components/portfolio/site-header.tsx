import { ArrowUpRight } from "lucide-react";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Mohammed Amr, home">
        <span className={styles.brandIcon} aria-hidden="true">M</span>
        <span>THE CURIOUS<br />MULTIVERSE</span>
      </a>
      <p className={styles.note}>A portfolio by Mohammed Amr</p>
      <a className={styles.contact} href="#contact">Let’s talk <ArrowUpRight aria-hidden="true" size={15} /></a>
    </header>
  );
}
