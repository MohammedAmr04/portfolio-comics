import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import styles from "./hero-section.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.issueBar}><span>THE CURIOUS MULTIVERSE</span><span>EARTH-404 · ISSUE NO. 01</span><span>CAIRO, EGYPT</span></div>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>SOFTWARE DEVELOPER <span>×</span> CREATIVE EXPLORER</p>
        <h1 id="hero-title"><span>Mohammed</span><span>Amr<span className={styles.period}>!</span></span></h1>
        <div className={styles.speechBubble}>Curious soul who loves trying weird and new things.</div>
        <p className={styles.description}>Teacher &amp; mentor. Collector of moments. Always following the next strange idea.</p>
        <div className={styles.actions}>
          <a className={styles.buttonComic} href="#projects">ENTER THE MULTIVERSE <ArrowDownRight aria-hidden="true" size={18} /></a>
          <a className={styles.cvLink} href="/resume/Mohammed-Amr-CV.pdf" target="_blank" rel="noreferrer">Open my CV <ArrowUpRight aria-hidden="true" size={17} /></a>
        </div>
        <div className={styles.footnote}><span>01</span><i /> THE STORY STARTS HERE</div>
      </div>
      <div className={styles.art}>
        <span className={styles.artShadow} />
        <Image className={styles.character} src="/images/mohammed-amr-hero.png" alt="Comic illustration of Mohammed Amr wearing his red jacket, backpack, and headphones" fill priority sizes="(max-width: 760px) 90vw, 42vw" />
        <span className={styles.coverLabel}>EARTH-404 / 001</span>
        <span className={styles.artSlogan}>SOFTWARE<br />IS ART!</span>
        <span className={styles.burst} aria-hidden="true">ZAP!</span>
        <span className={styles.sideNote}>THE CURIOUS DEV · A CAIRO ORIGINAL</span>
      </div>
      <a className={styles.scrollCue} href="#about">FLIP TO CHAPTER 01 <ArrowDownRight aria-hidden="true" size={16} /></a>
      <span className={styles.coverNumber} aria-hidden="true">404</span>
    </section>
  );
}
