import Footer from '../components/layout/Footer/Footer';
import Header from '../components/layout/Header/Header';
import Benefits from '../components/sections/Benefits/Benefits';
import Faq from '../components/sections/Faq/Faq';
import Hero from '../components/sections/Hero/Hero';
import Programs from '../components/sections/Programs/Programs';
import RegistrationForm from '../components/sections/RegistrationForm/RegistrationForm';
import { SECTION_IDS } from '../content/siteContent';
import styles from './App.module.css';

/** Page outline: layout shell (Header + Footer) around the content sections. */
export default function App() {
  return (
    <>
      <a className={styles.skipLink} href={`#${SECTION_IDS.main}`}>
        Skip to main content
      </a>
      <Header />
      {/* tabIndex -1 lets the skip link move keyboard focus here. */}
      <main id={SECTION_IDS.main} className={styles.main} tabIndex={-1}>
        <Hero />
        <Benefits />
        <Programs />
        <RegistrationForm />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
