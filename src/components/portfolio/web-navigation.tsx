"use client";

import { useEffect, useState } from "react";
import { navigation } from "./data";
import styles from "./web-navigation.module.css";

const sectionIds = ["top", "about", "projects", "experience", "skills", "contact"];

export function WebNavigation() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={styles.webMap} aria-label="Portfolio section web">
      <svg className={styles.threads} viewBox="0 0 220 220" fill="none" aria-hidden="true">
        <path d="M220 220 18 18M220 220 118 8M220 220 210 42M220 220 38 94M220 220 80 198M220 220 200 145M220 220 8 153" />
        <path d="M20 18Q115 0 210 42M18 18Q4 97 38 94M38 94Q112 51 210 42M38 94Q45 157 80 198M80 198Q143 173 200 145M210 42Q226 95 200 145M38 94Q131 83 200 145" />
      </svg>
      <div className={styles.hub} aria-hidden="true"><span>MA</span></div>
      {navigation.map((item) => (
        <a
          className={`${styles.node} ${styles[item.id]}`}
          href={`#${item.id}`}
          key={item.id}
          aria-label={`Go to ${item.label}`}
          aria-current={activeSection === item.id ? "location" : undefined}
        >
          <span className={styles.number}>{item.number}</span>
          <span className={styles.label}>{item.short}</span>
        </a>
      ))}
    </nav>
  );
}
