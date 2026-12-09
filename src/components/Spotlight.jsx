import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { SHOP_PRODUCTS } from '../data/catalog';

// Spotlight slider: rotates through every product we sell.
const SLIDES = SHOP_PRODUCTS;

export default function Spotlight() {
  const { formatPrice, openColorModal } = useCart();
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsPlaying(!motionPreference.matches);

    const handleMotionPreferenceChange = () => {
      setIsPlaying(!motionPreference.matches);
    };
    motionPreference.addEventListener('change', handleMotionPreferenceChange);
    return () => motionPreference.removeEventListener('change', handleMotionPreferenceChange);
  }, []);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const product = SLIDES[active];

  const goTo = (idx) => {
    setActive((idx + SLIDES.length) % SLIDES.length);
    setIsPlaying(false);
  };

  return (
    <div id="spotlight" className="shopify-section section-spotlight">
      <section className="spot" data-theme="ivory" aria-label="Our products">
        <div className="spot__media reveal is-in">
          <button
            type="button"
            className="spot__image-stage"
            aria-label={`Choose options for ${product.shortName || product.title}`}
            onClick={() => openColorModal(product)}
          >
            {SLIDES.map((slide, idx) => (
              <img
                key={slide.id}
                className={idx === active ? 'is-active' : ''}
                src={slide.image}
                alt={idx === active ? slide.shortName || slide.title : ''}
                aria-hidden={idx !== active}
                width="1080"
                height="1080"
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            ))}
            <span className="pcard__badge">{product.badge || 'New'}</span>
          </button>

          <div className="spot__gallery-controls">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                className={`spot__expression-thumb ${active === idx ? 'is-active' : ''}`}
                aria-label={`Show ${slide.shortName || slide.title}`}
                aria-pressed={active === idx}
                onClick={() => goTo(idx)}
              >
                <img src={slide.image} alt="" width="64" height="64" loading="lazy" />
              </button>
            ))}
            <button
              type="button"
              className="spot__motion-toggle"
              onClick={() => setIsPlaying((playing) => !playing)}
              aria-label={isPlaying ? 'Pause product slider' : 'Play product slider'}
              aria-pressed={isPlaying}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>
          </div>
        </div>

        <div className="spot__info reveal is-in" aria-live="polite">
          <p className="eyebrow">
            <span className="dot"></span>
            {String(active + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')} · Made in Erode
          </p>
          <h2 className="statement spot__name">{product.shortName || product.title}</h2>
          <p className="spot__type">{product.type}</p>
          <p className="spot__tagline">{product.tagline}</p>
          <p className="price">
            {formatPrice(product.price)}
            {product.originalPrice && (
              <s className="pcard__was" style={{ marginLeft: '10px', color: 'var(--soft)' }}>
                {formatPrice(product.originalPrice)}
              </s>
            )}
            <small>WhatsApp order · Erode dispatch</small>
          </p>
          <div className="spot__actions">
            <button className="btn btn--lg spot__cta" onClick={() => openColorModal(product)}>
              Shop now <span aria-hidden="true">&rarr;</span>
            </button>
            <div className="spot__arrows">
              <button type="button" className="spot__arrow" onClick={() => goTo(active - 1)} aria-label="Previous product">
                &larr;
              </button>
              <button type="button" className="spot__arrow" onClick={() => goTo(active + 1)} aria-label="Next product">
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
