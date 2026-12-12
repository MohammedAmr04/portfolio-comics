import { ArrowUpRight, Mail } from "lucide-react";
import { SectionKicker } from "./section-topline";
import styles from "./contact-section.module.css";

export function ContactSection() {
  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-title">
      <div className={styles.texture} aria-hidden="true" />
      <div className={styles.topline}><span>FINAL CHAPTER / YOUR TURN</span><span>OPEN TO GOOD CONVERSATIONS</span></div>
      <SectionKicker>SEND A SIGNAL</SectionKicker>
      <h2 id="contact-title">Got a curious<br /><em>idea?</em></h2>
      <p className={styles.copy}>Have a product to build, a tricky problem to untangle, or a team that loves asking “what if?” I’d like to hear about it.</p>
      <a className={styles.email} href="mailto:mohammedamr200497@gmail.com">mohammedamr200497@gmail.com <ArrowUpRight aria-hidden="true" size={22} /></a>
      <div className={styles.bottom}>
        <div className={styles.socials}>
          <a href="https://github.com/MohammedAmr04" target="_blank" rel="noreferrer"><span className={styles.socialMark} aria-hidden="true">GH</span> GitHub <ArrowUpRight aria-hidden="true" size={13} /></a>
          <a href="https://linkedin.com/in/mohammed-amr-abd-elsayed" target="_blank" rel="noreferrer"><span className={styles.socialMark} aria-hidden="true">in</span> LinkedIn <ArrowUpRight aria-hidden="true" size={13} /></a>
          <a href="mailto:mohammedamr200497@gmail.com"><Mail aria-hidden="true" size={16} /> Email <ArrowUpRight aria-hidden="true" size={13} /></a>
        </div>
        <a className={styles.cv} href="/resume/Mohammed-Amr-CV.pdf" target="_blank" rel="noreferrer">Open my CV <ArrowUpRight aria-hidden="true" size={17} /></a>
      </div>
    </section>
  );
}
