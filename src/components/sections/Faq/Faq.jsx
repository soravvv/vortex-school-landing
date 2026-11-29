import { FAQ, SECTION_IDS } from '../../../content/siteContent';
import layout from '../../../styles/layout.module.css';
import styles from './Faq.module.css';

/**
 * Frequently asked questions as native <details>/<summary> disclosures: the
 * browser provides keyboard support (Enter/Space) and announces open/closed
 * state with no custom JavaScript.
 */
export default function Faq() {
  const headingId = `${SECTION_IDS.faq}-heading`;

  return (
    <section id={SECTION_IDS.faq} className={layout.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {FAQ.heading}
      </h2>
      <div className={styles.list}>
        {FAQ.items.map((item) => (
          <details key={item.question} className={styles.item}>
            <summary className={styles.question}>
              <span>{item.question}</span>
              <span className={styles.marker} aria-hidden="true" />
            </summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
