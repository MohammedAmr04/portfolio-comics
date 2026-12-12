import { skillGroups } from "./data";
import { SectionKicker, SectionTopline } from "./section-topline";
import styles from "./skills-section.module.css";

export function SkillsSection() {
  return (
    <section className={styles.section} id="skills" aria-labelledby="skills-title">
      <SectionTopline left="CHAPTER 04 / SKILLS" right="TOOLS IN THE BELT" />
      <div className={styles.heading}><div><SectionKicker>MY TOOLKIT</SectionKicker><h2 id="skills-title">Good tools.<br /><em>Better questions.</em></h2></div><p>The stack changes with the problem. These are the tools I’ve used to solve real ones.</p></div>
      <div className={styles.groups}>{skillGroups.map((group, index) => (
        <div className={styles.group} key={group.title}>
          <div className={styles.title}><span>0{index + 1}</span><h3>{group.title}</h3></div>
          <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
      ))}</div>
    </section>
  );
}
