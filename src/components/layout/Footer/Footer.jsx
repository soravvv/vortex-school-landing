import { useState } from 'react';
import { BRAND, FOOTER, SECTION_IDS } from '../../../content/siteContent';
import styles from './Footer.module.css';

/**
 * Site footer: brand line and Programs · Privacy · Contact.
 * "Privacy" toggles the approved privacy notice in place; "Contact" leads to
 * the registration form (the brief forbids inventing an email or phone).
 */
export default function Footer() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const { programs, contact } = FOOTER.links;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.brand}>
          <span className={styles.brandName}>{BRAND.name}</span>
          <span className={styles.dot} aria-hidden="true">•</span>
          <span>{BRAND.tagline}</span>
        </p>

        <nav aria-label="Footer">
          <ul className={styles.links}>
            <li>
              <a className={styles.link} href={programs.href}>{programs.label}</a>
            </li>
            <li>
              <button
                type="button"
                className={styles.link}
                aria-expanded={isPrivacyOpen}
                aria-controls={SECTION_IDS.privacy}
                onClick={() => setIsPrivacyOpen((open) => !open)}
              >
                {FOOTER.privacyLabel}
              </button>
            </li>
            <li>
              <a className={styles.link} href={contact.href}>{contact.label}</a>
            </li>
          </ul>
        </nav>

        <p id={SECTION_IDS.privacy} className={styles.privacy} hidden={!isPrivacyOpen}>
          {FOOTER.privacyText}
        </p>

        <p className={styles.copyright}>{`© ${BRAND.copyrightYear} ${BRAND.name}`}</p>
      </div>
    </footer>
  );
}
