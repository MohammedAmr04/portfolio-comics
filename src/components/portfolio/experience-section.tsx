import { MapPin } from "lucide-react";
import { roles } from "./data";
import { SectionKicker, SectionTopline } from "./section-topline";
import styles from "./experience-section.module.css";

export function ExperienceSection() {
  return (
    <section className={styles.section} id="experience" aria-labelledby="experience-title">
      <SectionTopline left="CHAPTER 03 / EXPERIENCE" right="THE ORIGIN STORY" />
      <div className={styles.heading}><div><SectionKicker>WHERE I’VE BEEN</SectionKicker><h2 id="experience-title">Learning by<br /><em>building things.</em></h2></div><p>A path through product teams, production systems, and the people I’ve learned alongside.</p></div>
      <div className={styles.timeline}>{roles.map((role, index) => (
        <article className={styles.item} key={role.company}>
          <div className={styles.marker}><span>0{index + 1}</span><i /></div>
          <div className={styles.period}>{role.period}</div>
          <div className={styles.detail}>
            <div className={styles.title}><h3>{role.company}</h3><span>{role.title}</span></div>
            <p className={styles.location}><MapPin aria-hidden="true" size={14} /> {role.location}</p>
            <ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <p className={styles.stack}>{role.stack}</p>
          </div>
        </article>
      ))}</div>
      <IEEECard />
    </section>
  );
}

function IEEECard() {
  return (
    <article className={styles.ieee}>
      <div className={styles.ieeeLabel}><strong>IEEE</strong><span>THE KNOWLEDGE<br />SHOULD TRAVEL</span></div>
      <div className={styles.ieeeCopy}><SectionKicker>FEB 2023 — OCT 2025 / VOLUNTEERING</SectionKicker><h3>From learner<br />to <em>Frontend Director.</em></h3><p>At IEEE FCAIH Student Activity, I led the frontend track, delivered 15+ technical sessions, mentored 10+ student projects, and organized a React workshop for 25+ students.</p></div>
      <span className={styles.scribble} aria-hidden="true">↗</span>
    </article>
  );
}
