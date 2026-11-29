import { PROGRAMS, SECTION_IDS } from '../../../content/siteContent';
import layout from '../../../styles/layout.module.css';
import styles from './Programs.module.css';

/** "Explore learning pathways": the three programs. */
export default function Programs() {
  const headingId = `${SECTION_IDS.programs}-heading`;

  return (
    <section id={SECTION_IDS.programs} className={layout.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {PROGRAMS.heading}
      </h2>
      <ul className={layout.cardGrid}>
        {PROGRAMS.items.map((program) => (
          <li key={program.name}>
            <article className={styles.card}>
              <h3 className={styles.name}>{program.name}</h3>
              <p className={styles.text}>{program.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
