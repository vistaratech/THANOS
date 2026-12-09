import React from 'react';
import { REAL_POSTS, INSTAGRAM_URL } from '../data/catalog';

export default function RealBuilds() {
  return (
    <div id="real-builds" className="shopify-section section-real">
      <section className="section section--tight" data-theme="ivory" aria-label="Real builds from Instagram">
        <header className="section__head">
          <div>
            <p className="eyebrow">
              <span className="dot"></span>@yohesh._.life
            </p>
            <h2 className="statement section__title">Real builds</h2>
          </div>
          <a className="section__link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Follow on Instagram &rarr;
          </a>
        </header>

        <div className="real-grid">
          {REAL_POSTS.map((post) => (
            <a
              key={post.href}
              className="real-grid__item"
              href={post.href}
              target="_blank"
              rel="noreferrer"
            >
              <img src={post.image} alt={post.label} width="1080" height="1080" loading="lazy" />
              <span className="real-grid__label">{post.label}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
