import styles from "./project-card.module.css";

type Project = (typeof import("./data"))["projects"][number];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`${styles.card} ${project.theme === "pos" ? styles.pos : styles.tolido}`}>
      <div className={styles.art} aria-hidden="true">
        <span className={styles.gridTexture} />
        <span className={styles.number}>{project.number}</span>
        <span className={styles.stamp}>{project.stamp.map((line) => <span key={line}>{line}</span>)}</span>
        {project.theme === "pos" ? <PosReceipt /> : <TolidoWindow />}
        <span className={styles.caption}>{project.theme === "pos" ? "POINT OF SALE / OFFLINE FIRST" : "COMMERCE / MULTI-REGION"}</span>
      </div>
      <div className={styles.details}>
        <div className={styles.titleLine}><span>{project.number} /</span><h3>{project.name}</h3></div>
        <p className={styles.type}>{project.type}</p>
        <p className={styles.description}>{project.description}</p>
        <p className={styles.proof}><i />{project.proof}</p>
        <ul className={styles.tags} aria-label={`${project.name} technologies`}>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    </article>
  );
}

function PosReceipt() {
  return <div className={styles.receipt}><span>DAILY TOTAL</span><strong>LE 08,420</strong><i /><span>TRANSACTION COMPLETE</span></div>;
}

function TolidoWindow() {
  return <div className={styles.window}><span>● ● ●</span><strong>Find your<br />next thing.</strong><small>DISCOVER / SHOP</small></div>;
}
