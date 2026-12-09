import React from 'react';
import { useCart } from '../context/CartContext';
import { SHOP_PRODUCTS, INSTAGRAM_URL } from '../data/catalog';

export default function ShopProducts() {
  const { formatPrice, openColorModal } = useCart();

  return (
    <div id="shop" className="shopify-section section-products">
      {/* Old links to #new still land here */}
      <span id="new" className="anchor-offset" aria-hidden="true"></span>
      <section className="section" data-theme="ivory" aria-label="Shop all products">
        <header className="section__head">
          <div>
            <p className="eyebrow">
              <span className="dot"></span>Made in Erode · Pan-India delivery
            </p>
            <h2 className="statement section__title">Shop all</h2>
          </div>
          <a className="section__link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Watch the builds &rarr;
          </a>
        </header>

        <div className="shop-grid">
          {SHOP_PRODUCTS.map((product) => (
            <article key={product.id} className="pcard scard">
              <button
                type="button"
                className="pcard__media scard__media"
                onClick={() => openColorModal(product)}
                aria-label={`Choose options for ${product.shortName || product.title}`}
              >
                <img
                  src={product.image}
                  alt={product.shortName || product.title}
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

              <div className="scard__body">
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
                <p className="pcard__price">
                  {formatPrice(product.price)}
                  {product.originalPrice && (
                    <s className="pcard__was">{formatPrice(product.originalPrice)}</s>
                  )}
                </p>
              </div>

              <button className="pcard__add scard__add" onClick={() => openColorModal(product)}>
                Add to cart
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
