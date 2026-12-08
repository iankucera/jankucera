import styles from "./page.module.css";

export default function Home() {
  return (
    <main id="domov" className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="#domov" aria-label="Ján Kučera, domov">
          <span className={styles.brandMark}>jk</span>
          <span>ján kučera</span>
        </a>
        <nav className={styles.nav} aria-label="Hlavná navigácia">
          <a href="#projekty">Projekty</a>
          <a href="#o-mne">O mne</a>
          <a href="#stack">Technológie</a>
        </nav>
        <a className={styles.headerLink} href="#projekty">
          Pozrieť projekty <span aria-hidden="true">↘</span>
        </a>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span className={styles.statusDot} />
            FULL-STACK DEVELOPER <span className={styles.eyebrowDivider}>/</span>{" "}
            SLOVENSKO
          </p>
          <h1 id="hero-title">
            Premieňam nápady
            <br />
            na <span className={styles.highlight}>funkčné weby.</span>
          </h1>
          <p className={styles.heroDescription}>
            Som Ján Kučera. Tvorím digitálne produkty od prvého návrhu až po
            spoľahlivý backend — s dôrazom na jednoduchosť, rýchlosť a detail.
          </p>
          <a className={styles.primaryLink} href="#projekty">
            Spoznaj moje projekty <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className={styles.heroVisual} aria-label="Technológie, s ktorými pracujem">
          <div className={styles.visualTopline}>
            <span>MÔJ PRÍSTUP</span>
            <span className={styles.windowDots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className={styles.visualHeadline}>
            <span>Nápad</span>
            <span className={styles.visualArrow} aria-hidden="true">
              ↘
            </span>
            <span>produkt</span>
          </div>
          <div className={styles.codeCard}>
            <div className={styles.codeLine}>
              <span className={styles.codeNumber}>01</span>
              <span className={styles.codePurple}>const</span>
              <span className={styles.codeWhite}> frontend</span>
              <span className={styles.codeMuted}> = </span>
              <span className={styles.codeGreen}>&quot;Next.js&quot;</span>
            </div>
            <div className={styles.codeLine}>
              <span className={styles.codeNumber}>02</span>
              <span className={styles.codePurple}>const</span>
              <span className={styles.codeWhite}> backend</span>
              <span className={styles.codeMuted}> = </span>
              <span className={styles.codeGreen}>&quot;PHP&quot;</span>
            </div>
            <div className={styles.codeLine}>
              <span className={styles.codeNumber}>03</span>
              <span className={styles.codePurple}>const</span>
              <span className={styles.codeWhite}> data</span>
              <span className={styles.codeMuted}> = </span>
              <span className={styles.codeGreen}>&quot;MySQL&quot;</span>
            </div>
            <div className={styles.codeDivider} />
            <p className={styles.codeComment}>
              <span aria-hidden="true">✳</span> Od nápadu po spustenie.
            </p>
          </div>
          <span className={styles.visualBadge}>VÝVOJ S ROZUMOM</span>
          <span className={styles.visualOrbit} aria-hidden="true" />
        </div>

        <a className={styles.scrollCue} href="#projekty">
          <span className={styles.scrollLine} />
          POSUŇ SA NIŽŠIE
        </a>
      </section>

      <section id="projekty" className={styles.projects} aria-labelledby="projects-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.sectionKicker}>01 / VYBRANÉ PROJEKTY</p>
            <h2 id="projects-title">
              Veci, ktoré <span>práve vznikajú.</span>
            </h2>
          </div>
          <p className={styles.sectionIntro}>
            Dva nové projekty. Každý s vlastným nápadom, oba postavené s chuťou
            robiť web lepšie.
          </p>
        </div>

        <div className={styles.projectGrid}>
          <article className={`${styles.projectCard} ${styles.pulseCard}`}>
            <div className={styles.projectCardTop}>
              <span className={styles.projectIndex}>PROJEKT / 01</span>
              <span className={styles.projectStatus}>
                <i /> Vo vývoji
              </span>
            </div>
            <div className={styles.pulseArtwork} aria-hidden="true">
              <span className={styles.pulseWord}>PULSE</span>
              <span className={styles.pulseWave}>
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className={styles.pulseCaption}>FLIPPERS</span>
            </div>
            <div className={styles.projectInfo}>
              <div>
                <h3>PulseFlippers</h3>
                <p>
                  Nový digitálny projekt, ktorý je momentálne vo vývoji. Viac
                  detailov a ukážok už čoskoro.
                </p>
              </div>
            </div>
          </article>

          <article className={`${styles.projectCard} ${styles.zozenCard}`}>
            <div className={styles.projectCardTop}>
              <span className={styles.projectIndex}>PROJEKT / 02</span>
              <span className={styles.projectStatus}>
                <i /> Vo vývoji
              </span>
            </div>
            <div className={styles.zozenArtwork} aria-hidden="true">
              <span className={styles.zozenSun} />
              <span className={styles.zozenLetter}>z.</span>
              <span className={styles.zozenLabel}>NÁPAD → REALITA</span>
              <span className={styles.zozenGrid} />
            </div>
            <div className={styles.projectInfo}>
              <div>
                <h3>Zožeň</h3>
                <p>
                  Webový projekt Zožeň je v príprave. Priebežne doplním ďalšie
                  informácie, keď bude pripravený na predstavenie.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="o-mne" className={styles.about} aria-labelledby="about-title">
        <div className={styles.aboutMarker}>
          <span>02</span>
          <span className={styles.markerLine} />
          <span>O MNE</span>
        </div>
        <div className={styles.aboutContent}>
          <h2 id="about-title">
            Dobrý web nie je len pekný. <span>Musí aj fungovať.</span>
          </h2>
          <p>
            Baví ma skladať celý obraz — od prvého riadku na obrazovke až po
            databázu, ktorá drží všetko pokope. Pri každom projekte hľadám
            riešenie, ktoré je rýchle, zrozumiteľné a pripravené rásť.
          </p>
        </div>
        <div id="stack" className={styles.stackPanel}>
          <p className={styles.sectionKicker}>TECHNOLÓGIE, KTORÉ STAVIAJÚ ZÁKLAD</p>
          <div className={styles.stackItems}>
            <div>
              <span className={styles.stackNumber}>01</span>
              <strong>Next.js</strong>
              <span>Frontend</span>
            </div>
            <div>
              <span className={styles.stackNumber}>02</span>
              <strong>PHP</strong>
              <span>Backend</span>
            </div>
            <div>
              <span className={styles.stackNumber}>03</span>
              <strong>MySQL</strong>
              <span>Dáta</span>
            </div>
          </div>
          <p className={styles.hostingNote}>
            Jednoduché nasadenie na Websupporte. Pripravené na ďalší rast.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <a className={styles.brand} href="#domov" aria-label="Späť na začiatok">
          <span className={styles.brandMark}>jk</span>
          <span>ján kučera</span>
        </a>
        <p>Digitálne produkty s dobrým základom.</p>
        <a className={styles.backToTop} href="#domov">
          SPÄŤ NA ZAČIATOK <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </main>
  );
}
