import flexibleIcon from '../../../assets/icons/flexible.svg';
import mentorsIcon from '../../../assets/icons/mentors.svg';
import projectsIcon from '../../../assets/icons/projects.svg';
import { BENEFITS, SECTION_IDS } from '../../../content/siteContent';
import layout from '../../../styles/layout.module.css';
import styles from './Benefits.module.css';

/** Maps a benefit id from siteContent to its supplied icon. */
const ICONS = {
  mentors: mentorsIcon,
  projects: projectsIcon,
  flexible: flexibleIcon,
};

/** "Why learn with Vortex?" — the "Outcomes" target in the navigation. */
export default function Benefits() {
  const headingId = `${SECTION_IDS.outcomes}-heading`;

  return (
    <section id={SECTION_IDS.outcomes} className={layout.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {BENEFITS.heading}
      </h2>
      <ul className={layout.cardGrid}>
        {BENEFITS.items.map((benefit) => (
          <li key={benefit.id}>
            <article className={styles.card}>
              {/* Decorative: the title beside it already says what it means. */}
              <img className={styles.icon} src={ICONS[benefit.id]} alt="" width="48" height="48" />
              <h3 className={styles.title}>{benefit.title}</h3>
              <p className={styles.text}>{benefit.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
