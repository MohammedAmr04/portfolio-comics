import styles from "./education-section.module.css";

export function EducationSection() {
  return (
    <section className={styles.section} aria-label="Education">
      <div className={styles.index}>A LITTLE<br />FOUNDATION</div>
      <div><p>EDUCATION / 2021 — 2025</p><h2>B.Sc. Computer Science <span>(Information Systems)</span></h2><p>Helwan University · Cairo, Egypt · Overall grade: Very Good</p></div>
      <span className={styles.seal} aria-hidden="true">HU</span>
    </section>
  );
}
