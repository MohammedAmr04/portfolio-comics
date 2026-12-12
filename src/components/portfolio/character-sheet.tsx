import Image from "next/image";
import styles from "./character-sheet.module.css";

export function CharacterSheet() {
  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}><span>EARTH-404 / CHARACTER FILE</span><span>ONE CHARACTER · MANY WORLDS</span></figcaption>
      <Image src="/images/mohammed-amr-character-sheet.png" alt="Mohammed Amr character sheet with full-body turnarounds, expressions, Cairo comic scenes, favorite gear, and multiverse style variations" width={1536} height={1024} sizes="(max-width: 760px) 92vw, 80vw" />
    </figure>
  );
}
