import React from 'react';
import { useCart } from '../context/CartContext';
import { NEW_PRODUCTS, INSTAGRAM_URL } from '../data/catalog';

export default function NewDrops() {
  const { formatPrice, openColorModal } = useCart();
  // Card titles use the short product names (e.g. "Partha Robot").

  return (
    <div id="new" className="shopify-section section-products">
      <section className="section" data-theme="ivory" aria-label="New drops">
        <header className="section__head">
          <div>
            <p className="eyebrow">
              <span className="dot"></span>Fresh from the lab · Real builds
            </p>
            <h2 className="statement section__title">New drops</h2>
          </div>
          <a className="section__link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Watch the builds &rarr;
          </a>
        </header>

        <div className="ndrops">
          {NEW_PRODUCTS.map((product) => (
            <article key={product.id} className="pcard ndrop">
              <button
                type="button"
                className="pcard__media ndrop__media"
                onClick={() => openColorModal(product)}
                aria-label={`Choose options for ${product.title}`}
              >
                <img
                  src={product.image}
                  alt={product.title}
                  width="1080"
                  height="1080"
                  loading="lazy"
                />
                {product.altImage && (
                  <img
                    src={product.altImage}
                    alt=""
                    aria-hidden="true"
                    width="1080"
                    height="1080"
                    loading="lazy"
                    className="pcard__alt"
                  />
                )}
                <span className="pcard__badge">{product.badge || 'New'}</span>
              </button>

              <div className="pcard__body">
                <div>
                  <h3 className="pcard__name">
                    <a
                      href={`#${product.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openColorModal(product);
                      }}
                    >
                      {product.shortName || product.title}
                    </a>
                  </h3>
                  <p className="pcard__type">{product.type}</p>
                </div>
                <p className="pcard__price">
                  {formatPrice(product.price)}
                  {product.originalPrice && (
                    <s className="pcard__was">{formatPrice(product.originalPrice)}</s>
                  )}
                </p>
              </div>

              {product.tagline && <p className="ndrop__copy">{product.tagline}</p>}

              <div className="ndrop__actions">
                <button className="pcard__add" onClick={() => openColorModal(product)}>
                  Add to cart
                </button>
                {product.reel && (
                  <a className="ndrop__reel" href={product.reel} target="_blank" rel="noreferrer">
                    Watch reel &rarr;
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
