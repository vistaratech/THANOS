import React from 'react';
import { INSTAGRAM_URL, SHOP_PRODUCTS } from '../data/catalog';

const STATS = [
  { value: String(SHOP_PRODUCTS.length), label: 'Products launched' },
  { value: '6.6K+', label: 'Makers following the builds' },
  { value: '100%', label: 'Designed and 3D printed in Erode' },
  { value: '2–4 days', label: 'Pan-India delivery' }
];

const PILLARS = [
  {
    num: '01',
    title: 'Design',
    copy: 'Every shell is modelled and 3D printed in our Erode studio. Chunky, colourful, made to be picked up.'
  },
  {
    num: '02',
    title: 'Build',
    copy: 'ESP32 boards, OLED faces, relays and servos, all wired and coded by us. No white-label imports.'
  },
  {
    num: '03',
    title: 'Share',
    copy: 'We post every build openly on Instagram, from the first part to the final setup, so you can learn along.'
  }
];

export default function Company() {
  return (
    <div id="company" className="shopify-section section-company">
      <section className="company" data-theme="ivory" aria-label="About the YUYK company">
        <div className="company__intro">
          <p className="eyebrow">
            <span className="dot"></span>About YUYK · Erode, Tamil Nadu
          </p>
          <h2 className="statement company__title">
            Tech with
            <br />
            personality.
          </h2>
          <p className="company__lead">
            YUYK is a small hardware studio from Erode. We make everyday tech that's fun to own:
            desk robots, smart home gear and wearable gadgets. Every product is built, tested and
            shipped by the same team that dreamed it up.
          </p>
          <p className="company__by">Powered by Exceptionz × Vistara Tech</p>
          <div className="company__actions">
            <a className="btn btn--lg" href="#new">
              See what we make <span aria-hidden="true">&rarr;</span>
            </a>
            <a className="btn btn--lg btn--ghost" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Follow the builds
            </a>
          </div>
        </div>

        <div className="company__side">
          <dl className="company__stats">
            {STATS.map((s) => (
              <div key={s.label} className="company__stat">
                <dt>{s.label}</dt>
                <dd className="statement">{s.value}</dd>
              </div>
            ))}
          </dl>

          <ol className="company__pillars">
            {PILLARS.map((p) => (
              <li key={p.num}>
                <span className="company__num">{p.num}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
