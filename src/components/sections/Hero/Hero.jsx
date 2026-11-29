import heroImageUrl from '../../../assets/hero_learning.webp';
import { HERO } from '../../../content/siteContent';
import buttons from '../../../styles/buttons.module.css';
import styles from './Hero.module.css';

/** Opening section: the page's only <h1>, two calls to action and the artwork. */
export default function Hero() {
  return (
    <section className={styles.section} aria-labelledby="hero-heading">
      <div className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{HERO.eyebrow}</p>
          <h1 id="hero-heading" className={styles.title}>
            {HERO.heading}
          </h1>
          <p className={styles.description}>{HERO.description}</p>
          <div className={styles.actions}>
            <a className={buttons.primary} href={HERO.primaryCta.href}>
              {HERO.primaryCta.label}
            </a>
            <a className={buttons.secondary} href={HERO.secondaryCta.href}>
              {HERO.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className={styles.media}>
          {/* Supplied WebP (8.5 KB), imported so Vite fingerprints it and the
              path stays relative to the build. width/height prevent layout
              shift while it loads. */}
          <img src={heroImageUrl} alt={HERO.imageAlt} width="900" height="700" />
        </div>
      </div>
    </section>
  );
}
