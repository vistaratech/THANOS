import React from 'react';
import { useCart } from '../context/CartContext';
import { getProduct } from '../data/catalog';

const FEATURES = [
  { icon: '📱', title: 'Phone control', copy: 'Switch lights and fans ON/OFF from the app, from anywhere on Wi-Fi.' },
  { icon: '⏰', title: 'Schedules', copy: 'Lights on at 6, fan off at midnight. Set it once and forget it.' },
  { icon: '🔌', title: 'Fits your old board', copy: 'Sits inside your existing switch box. No new wiring for the whole house.' },
  { icon: '⚡', title: 'ESP32 inside', copy: 'ESP32 + relay in a 3D printed case. Easy to hack and extend.' }
];

export default function HomeAutomation() {
  const { formatPrice, openColorModal } = useCart();
  const product = getProduct('smart-switch-mini');
  if (!product) return null;

  return (
    <div id="home-automation" className="shopify-section section-home">
      <section className="home-auto" data-theme="blue" aria-label="Home automation">
        <div className="home-auto__media">
          <img
            src={product.image}
            alt="Mini Smart Switch fitted on an old switchboard"
            width="1080"
            height="1080"
            loading="lazy"
          />
          <img
            src={product.altImage}
            alt="Mini Smart Switch wiring with relay"
            width="1080"
            height="1080"
            loading="lazy"
          />
        </div>

        <div className="home-auto__info">
          <p className="eyebrow">
            <span className="dot"></span>Home automation
          </p>
          <h2 className="statement home-auto__title">
            Old switchboard
            <br />→ Smart.
          </h2>
          <p className="home-auto__copy">
            The Mini Smart Switch makes the switchboard you already have smart. You don't need new
            switches or to rewire the house. It's the same build from our 5-part Instagram series.
          </p>

          <ul className="home-auto__features">
            {FEATURES.map((f) => (
              <li key={f.title}>
                <span className="home-auto__icon" aria-hidden="true">{f.icon}</span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.copy}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="price home-auto__price">
            {formatPrice(product.price)}
            {product.originalPrice && (
              <s className="pcard__was">{formatPrice(product.originalPrice)}</s>
            )}
          </p>

          <div className="home-auto__actions">
            <button className="btn btn--lg" onClick={() => openColorModal(product)}>
              Make my home smart <span aria-hidden="true">&rarr;</span>
            </button>
            <a className="btn btn--lg btn--ghost" href={product.reel} target="_blank" rel="noreferrer">
              Watch the series
            </a>
          </div>
          <p className="home-auto__note">
            ⚠️ Mains wiring: please have it installed by an electrician, or ask us to help.
          </p>
        </div>
      </section>
    </div>
  );
}
