import styles from "./section-topline.module.css";

export function SectionTopline({ left, right }: { left: string; right: string }) {
  return <div className="portfolio-topline"><span>{left}</span><span>{right}</span></div>;
}

export function SectionKicker({ children }: { children: React.ReactNode }) {
  return <p className="portfolio-kicker">{children}</p>;
}

export function ArrowLink({ children, href }: { children: React.ReactNode; href: string }) {
  return <a className={styles.arrowLink} href={href}><span>{children}</span><span aria-hidden="true">↗</span></a>;
}
