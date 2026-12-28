import React, { useEffect, useRef, useState } from "react";
import styles from "./dashboard.module.css";

// The whole app in one frame: a gate that asks for a position, and the six
// readings that follow once it has one. The fix is a sample — a real place, so
// the clock under it can be the real time there — and everything else on the
// card is a snapshot, which is what the note beneath it says.
const ZONE = "Asia/Tokyo";
const LOCATING_MS = 900;

// Sunrise and sunset arrive from Open-Meteo already in the place's own local
// time, and the clock is read the same way here: the sample hour belongs to
// Kyoto whether the reader is in Osaka or in Berlin.
const Clock = ({ t, language }) => {
  const [now, setNow] = useState(() => new Date());

  // Aligned to the wall clock rather than to mount, so a card that appears at
  // :30.7 still flips its seconds when the second actually turns over.
  useEffect(() => {
    let timer;
    const tick = () => {
      setNow(new Date());
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    return () => clearTimeout(timer);
  }, []);

  const time = new Intl.DateTimeFormat(language, {
    timeZone: ZONE, hour: "2-digit", minute: "2-digit", hour12: false,
  }).format(now);
  const seconds = new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, second: "2-digit" }).format(now);
  const date = new Intl.DateTimeFormat(language, {
    timeZone: ZONE, year: "numeric", month: "short", day: "numeric", weekday: "short",
  }).format(now);

  return (
    <div className={styles.clock}>
      <div className={styles.face}>
        <span className={styles.time}>{time}</span>
        <span className={styles.seconds}>{seconds}</span>
      </div>
      <div className={styles.date}>{date}</div>
      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>{t.sunrise}</dt>
          <dd>{t.sunriseAt}</dd>
        </div>
        <div className={styles.row}>
          <dt>{t.sunset}</dt>
          <dd>{t.sunsetAt}</dd>
        </div>
      </dl>
    </div>
  );
};

// Partly cloudy: the one condition a single glyph has to be able to say, since
// it is the one the sample sky is in.
const WeatherGlyph = () => (
  <svg className={styles.glyph} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <circle cx="19" cy="18" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
    <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M19 4v4M19 28v4M5 18h4M29 18h4M9.5 8.5l2.8 2.8M25.7 24.7l2.8 2.8M28.5 8.5l-2.8 2.8M12.3 24.7l-2.8 2.8" />
    </g>
    <path
      d="M17 40a7 7 0 0 1 .6-13.9 9 9 0 0 1 16.8 2.2A6 6 0 0 1 34 40z"
      fill="var(--lo-ground)"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

// Not a map of anywhere: a few blocks, a river and a park, enough for the fix
// and two kept spots to sit on something.
const MapTile = ({ label }) => (
  <svg
    className={styles.map}
    viewBox="0 0 320 132"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label={label}
  >
    <rect width="320" height="132" fill="var(--lo-wash)" />
    <rect x="196" y="16" width="72" height="46" fill="var(--lo-park)" />
    <g stroke="var(--lo-street)" strokeWidth="6" strokeLinecap="square">
      <path d="M0 34h320M0 76h320M0 112h320" />
      <path d="M52 0v132M136 0v132M268 0v132" />
    </g>
    <path d="M196 0c14 34 -6 62 8 96c6 14 4 24 0 36" fill="none" stroke="var(--lo-river)" strokeWidth="10" />
    <g fill="var(--lo-accent)">
      <path d="M86 42a8 8 0 0 1 16 0c0 6-8 14-8 14s-8-8-8-14z" />
      <path d="M240 84a8 8 0 0 1 16 0c0 6-8 14-8 14s-8-8-8-14z" />
    </g>
    <circle cx="150" cy="70" r="18" fill="var(--lo-accent)" opacity="0.16" />
    <circle cx="150" cy="70" r="7" fill="var(--lo-accent)" stroke="var(--lo-ground)" strokeWidth="3" />
  </svg>
);

const Dashboard = ({ t, language }) => {
  // "off" is what a first visit looks like, and what the prerendered page on
  // disk is a photograph of — the gate, with its own words in it.
  const [stage, setStage] = useState("off");
  const [marked, setMarked] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const turnOn = () => {
    setStage("locating");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStage("on"), LOCATING_MS);
  };

  const turnOff = () => {
    clearTimeout(timer.current);
    setStage("off");
    setMarked(false);
  };

  if (stage !== "on") {
    return (
      <div className={styles.frame}>
        <div className={styles.gate}>
          <div className={styles.gateMark}>{t.gateHeading}</div>
          <p className={styles.gateBody}>{t.gateBody}</p>
          <button type="button" className={styles.enable} data-track="demo_enable" onClick={turnOn} disabled={stage === "locating"}>
            {stage === "locating" ? `${t.locating}…` : t.enable}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.frame}>
      <div className={styles.board}>
        <section className={styles.strip}>
          <div>
            <div className={styles.place}>{t.here.place}</div>
            <div className={styles.detail}>{t.here.detail}</div>
          </div>
          <div className={styles.readout}>
            <div className={styles.coords}>{t.here.coords}</div>
            <div className={styles.fixMeta}>{t.here.meta}</div>
          </div>
        </section>

        <div className={styles.grid}>
          <article className={styles.card}>
            <div className={styles.cardHead}>
              <h3 className={styles.cardTitle}>{t.clock.title}</h3>
              <span className={styles.cardMeta}>{t.clock.zone}</span>
            </div>
            <Clock t={t.clock} language={language} />
          </article>

          <article className={styles.card}>
            <div className={styles.cardHead}>
              <h3 className={styles.cardTitle}>{t.weather.title}</h3>
              <span className={styles.cardMeta}>
                {t.weather.highAt} / {t.weather.lowAt}
              </span>
            </div>
            <div className={styles.weatherTop}>
              <WeatherGlyph />
              <div>
                <div className={styles.temp}>{t.weather.temp}</div>
                <div className={styles.condition}>{t.weather.condition}</div>
              </div>
            </div>
            <dl className={styles.rows}>
              <div className={styles.row}>
                <dt>{t.weather.feels}</dt>
                <dd>{t.weather.feelsAt}</dd>
              </div>
              <div className={styles.row}>
                <dt>{t.weather.humidity}</dt>
                <dd>{t.weather.humidityAt}</dd>
              </div>
              <div className={styles.row}>
                <dt>{t.weather.wind}</dt>
                <dd>{t.weather.windAt}</dd>
              </div>
            </dl>
          </article>

          <article className={styles.cardWide}>
            <div className={styles.cardHead}>
              <h3 className={styles.cardTitle}>{t.map.title}</h3>
              <span className={styles.cardMeta}>{t.map.expand}</span>
            </div>
            <div className={styles.mapWrap}>
              <MapTile label={t.map.you} />
              <span className={styles.mapPill}>{t.map.you}</span>
            </div>
          </article>

          <article className={styles.cardWide}>
            <div className={styles.cardHead}>
              <h3 className={styles.cardTitle}>{t.nearby.title}</h3>
              <span className={styles.cardMeta}>{t.nearby.kind}</span>
            </div>
            <ul className={styles.nearby}>
              {t.nearby.items.map((item) => (
                <li className={styles.nearbyItem} key={item.name}>
                  <span className={styles.nearbyName}>{item.name}</span>
                  <span className={styles.nearbyMeta}>
                    <span>{t.nearby.source}</span>
                    <span>{item.distance}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className={styles.markRow}>
          {marked ? (
            <>
              <span className={styles.marked}>{t.mark.saved}</span>
              <button type="button" className={styles.undo} data-track="demo_unmark" onClick={() => setMarked(false)}>
                {t.mark.undo}
              </button>
              <span className={styles.hint}>{t.mark.hint}</span>
            </>
          ) : (
            <button type="button" className={styles.mark} data-track="demo_mark" onClick={() => setMarked(true)}>
              {t.mark.button}
            </button>
          )}
        </div>
      </div>

      <div className={styles.foot}>
        <span className={styles.note}>{t.note}</span>
        <button type="button" className={styles.off} data-track="demo_off" onClick={turnOff}>{t.off}</button>
      </div>
    </div>
  );
};

export default Dashboard;
