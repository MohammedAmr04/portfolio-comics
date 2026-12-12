import { ArrowLink, SectionKicker, SectionTopline } from "./section-topline";
import { CharacterSheet } from "./character-sheet";
import styles from "./about-section.module.css";

export function AboutSection() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <SectionTopline left="CHAPTER 01 / ABOUT" right="THE PERSON BEHIND THE PIXELS" />
      <div className={styles.layout}>
        <div><SectionKicker>BEHIND THE MASK</SectionKicker><h2 id="about-title">Curiosity<br />is the <em>starting point.</em></h2></div>
        <div className={styles.copy}>
          <p className={styles.lead}>I’m a software engineer who enjoys turning messy, real-world needs into clear and dependable products.</p>
          <p>My work moves between frontend craft and the systems behind it: interfaces, APIs, databases, authentication, and the details that make a product hold up in daily use. I’m especially drawn to projects that teach me something new.</p>
          <p>Outside the code, I’ve spent years teaching frontend development and helping other people find their way through the same bugs and breakthroughs.</p>
          <ArrowLink href="#experience">Read my origin story</ArrowLink>
        </div>
      </div>
      <div className={styles.proof} aria-label="Career highlights">
        <Stat value="1+" first="year building" second="professionally" />
        <Stat value="5+" first="businesses using" second="my POS product" />
        <Stat value="15+" first="technical sessions" second="delivered at IEEE" />
        <Stat value="10+" first="student projects" second="mentored" />
      </div>
      <CharacterSheet />
    </section>
  );
}

function Stat({ value, first, second }: { value: string; first: string; second: string }) {
  return <div className={styles.stat}><strong>{value}</strong><p>{first}<br />{second}</p></div>;
}
