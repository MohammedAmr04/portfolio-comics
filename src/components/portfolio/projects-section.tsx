import { SectionKicker, SectionTopline } from "./section-topline";
import { projects } from "./data";
import { ProjectCard } from "./project-card";
import styles from "./projects-section.module.css";

export function ProjectsSection() {
  return (
    <section className={styles.section} id="projects" aria-labelledby="projects-title">
      <SectionTopline left="CHAPTER 02 / SELECTED WORK" right="BUILT, SHIPPED, USED" />
      <div className={styles.heading}>
        <div><SectionKicker>THINGS I BUILD</SectionKicker><h2 id="projects-title">Work with a<br /><em>life of its own.</em></h2></div>
        <p>A couple of products I’ve taken from an idea to the hands of real people.</p>
      </div>
      <div className={styles.grid}>{projects.map((project) => <ProjectCard project={project} key={project.number} />)}</div>
    </section>
  );
}
