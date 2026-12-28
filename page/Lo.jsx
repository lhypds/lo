import React, { useEffect } from "react";
import meta from "./meta.json";
import { useStrings } from "./strings";
import LanguageSwitcher from "./LanguageSwitcher";
import Dashboard from "./Dashboard";
import Lightbox from "./Lightbox";
import { READING_ICONS } from "./icons";
import styles from "./lo.module.css";
import SHOT from "./assets/lo-dashboard.webp";
import GLASSES_SHOT from "./assets/lo-even.webp";

const { github, online } = meta.repositories[0];

const Lo = () => {
  const { t, language, languages, setLanguage } = useStrings();

  useEffect(() => {
    document.title = t.title;
  }, [t]);

  return (
    <div className={styles.page}>
      <nav className={styles.topbar}>
        <a className={styles.home} href="/">gcc³</a>
        <span className={styles.crumb}>/</span>
        <a className={styles.home} href="/apps">apps</a>
        <span className={styles.crumb}>/</span>
        <span className={styles.crumb}>lo</span>
        <LanguageSwitcher language={language} languages={languages} onChange={setLanguage} />
      </nav>

      <header className={styles.hero}>
        <div className={styles.heroText}>
          <h1 className={styles.wordmark}>lo</h1>
          {/* A heading, not a paragraph: it is the line that says what a name
              as short as this one means, to a reader and to a crawler alike. */}
          <h2 className={styles.tagline}>{t.tagline}</h2>
          <p className={styles.lede}>{t.lede}</p>
          <div className={styles.actions}>
            <a className={styles.primary} href={online} target="_blank" rel="noopener">{t.open}</a>
            <a className={styles.secondary} href={github} target="_blank" rel="noopener">{t.source}</a>
          </div>
        </div>
        <figure className={styles.shot}>
          <Lightbox src={SHOT} alt={t.shotAlt} />
        </figure>
      </header>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.gateTitle}</h2>
        <p className={styles.sectionLede}>{t.gateLede}</p>
        <Dashboard t={t.demo} language={language} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.readingsTitle}</h2>
        <div className={styles.readings}>
          {t.readings.map((reading, i) => (
            <div className={styles.reading} key={reading.name}>
              <h3 className={styles.readingName}>{READING_ICONS[i]}{reading.name}</h3>
              <p className={styles.readingBody}>{reading.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.marksTitle}</h2>
        <div className={styles.split}>
          <p className={styles.splitBody}>{t.marksBody}</p>
          <ul className={styles.splitList}>
            {t.marksList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.glassesTitle}</h2>
        <div className={styles.glasses}>
          <div className={styles.glassesText}>
            <p className={styles.splitBody}>{t.glassesBody}</p>
            <ul className={styles.splitList}>
              {t.glassesList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {/* One page of the lenses as lo-even draws it — black ink on nothing,
              since on the glasses it is green light on whatever is in front of
              you. The frame is the display's own 576×288, doubled pixel for
              pixel so a one-pixel line stays one on a retina screen; the
              attributes hold its shape until it arrives. */}
          <figure className={styles.glassesShot}>
            <img src={GLASSES_SHOT} alt={t.glassesShotAlt} width="576" height="288" />
          </figure>
        </div>
      </section>

      <section className={styles.sectionFlush}>
        <h2 className={styles.label}>{t.sourcesTitle}</h2>
        <p className={styles.sectionLede}>{t.sourcesLede}</p>
        <div className={styles.sources}>
          {t.sources.map((item) => (
            <div className={styles.source} key={item.name}>
              <div className={styles.sourceName}>{item.name}</div>
              <div className={styles.sourceBody}>{item.body}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.label}>{t.quietTitle}</h2>
        <div className={styles.split}>
          <p className={styles.splitBody}>{t.quietBody}</p>
          <ul className={styles.splitList}>
            {t.quietList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <a href={online}>lo.gcc3.com</a>
          <a href={github} target="_blank" rel="noopener">GitHub</a>
          <a href="/">gcc³</a>
        </div>
        <div className={styles.copyright}>© 2026 gcc3.com</div>
      </footer>
    </div>
  );
};

export default Lo;
