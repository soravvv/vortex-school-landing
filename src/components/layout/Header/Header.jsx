import { useEffect, useRef, useState } from 'react';
import logoUrl from '../../../assets/logo.svg';
import {
  BRAND, NAV_CTA, NAV_LINKS, SECTION_IDS,
} from '../../../content/siteContent';
import buttons from '../../../styles/buttons.module.css';
import styles from './Header.module.css';

const NAV_LIST_ID = 'primary-navigation-list';

/** Must match the tablet breakpoint in Header.module.css. */
const INLINE_NAV_QUERY = '(min-width: 768px)';

/**
 * Sticky site header: logo + primary navigation.
 *
 * Below 768px the links collapse behind a menu button that:
 * - exposes its state with aria-expanded / aria-controls;
 * - closes on link selection, on Escape (returning focus to the button),
 *   and when the viewport widens to the inline-navigation layout.
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    const query = window.matchMedia(INLINE_NAV_QUERY);
    const handleChange = (event) => {
      if (event.matches) setIsMenuOpen(false);
    };

    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  return (
    <header id={SECTION_IDS.top} className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href={`#${SECTION_IDS.top}`} onClick={closeMenu}>
          <img src={logoUrl} alt={`${BRAND.name} home`} width="440" height="110" />
        </a>

        <nav aria-label="Primary" className={styles.nav}>
          <button
            ref={toggleRef}
            type="button"
            className={styles.menuToggle}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            aria-controls={NAV_LIST_ID}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className={styles.menuIcon} aria-hidden="true" />
          </button>

          <ul
            id={NAV_LIST_ID}
            className={isMenuOpen ? `${styles.list} ${styles.listOpen}` : styles.list}
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className={styles.link} href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className={styles.ctaItem}>
              <a className={buttons.primary} href={NAV_CTA.href} onClick={closeMenu}>
                {NAV_CTA.label}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
