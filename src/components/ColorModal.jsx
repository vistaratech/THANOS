import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { getProduct, getVariants } from '../data/catalog';

export default function ColorModal() {
  const { selectedProductForModal, closeColorModal, addToCart, formatPrice } = useCart();
  // Prefer the catalogue entry so every product gets its own variants/images.
  const catalogProduct = selectedProductForModal ? getProduct(selectedProductForModal.id) : null;
  const product = catalogProduct ? { ...selectedProductForModal, ...catalogProduct } : selectedProductForModal;
  const VARIANTS = getVariants(product);
  const isYuyk = !product || !product.category || product.category === 'yuyk';
  const [selectedVariant, setSelectedVariant] = useState(VARIANTS[0].name);

  // Reset the chosen variant whenever a different product is opened.
  useEffect(() => {
    setSelectedVariant(VARIANTS[0].name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product && product.id]);

  if (!selectedProductForModal) return null;

  const activeVariant = VARIANTS.some((v) => v.name === selectedVariant) ? selectedVariant : VARIANTS[0].name;

  const handleAdd = () => {
    addToCart(product, activeVariant);
    closeColorModal();
  };

  return (
    <div className="modal-overlay" onClick={closeColorModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <span className="pcard__badge" style={{ position: 'static', marginBottom: '8px', display: 'inline-block' }}>
              {isYuyk ? 'Pre-order' : product.badge || 'New'}
            </span>
            <h2 className="statement" style={{ fontSize: '32px' }}>
              {product.title}
            </h2>
            <p style={{ color: 'var(--soft)', fontSize: '15px' }}>
              {isYuyk
                ? 'Select your favorite tactile companion color'
                : product.tagline || 'Choose your option below'}
            </p>
          </div>
          <button
            className="icon-btn"
            onClick={closeColorModal}
            aria-label="Close modal"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '20px', alignItems: 'center', marginBottom: '24px' }}>
          <img
            src={product.image}
            alt=""
            style={{ borderRadius: '16px', width: '100%', height: '120px', objectFit: 'cover' }}
          />
          <div>
            <p className="price" style={{ margin: '0 0 6px 0', fontSize: '24px' }}>
              {formatPrice(product.price)}
              {product.originalPrice && (
                <s className="pcard__was">{formatPrice(product.originalPrice)}</s>
              )}
            </p>
            <p style={{ fontSize: '13px', color: 'var(--green)', fontWeight: 600 }}>
              {isYuyk ? '✓ In stock for pre-order batch 1' : '✓ Made to order in Erode'}
            </p>
            <p style={{ fontSize: '13px', color: 'var(--soft)' }}>
              Cash on delivery available
            </p>
          </div>
        </div>

        {/* Color Choices */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 600, marginBottom: '10px' }}>
            {isYuyk ? 'Colour' : 'Option'}: <span style={{ color: 'var(--soft)', fontWeight: 400 }}>{activeVariant}</span>
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {VARIANTS.map((v) => {
              const isSelected = activeVariant === v.name;
              return (
                <button
                  key={v.name}
                  type="button"
                  onClick={() => setSelectedVariant(v.name)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 16px',
                    borderRadius: '999px',
                    border: isSelected ? '2px solid var(--ink)' : '1px solid rgba(20,20,20,0.18)',
                    background: isSelected ? 'var(--ink)' : '#fff',
                    color: isSelected ? 'var(--ivory)' : 'var(--ink)',
                    fontWeight: 600,
                    fontSize: '13px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <span
                    style={{
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      backgroundColor: v.hex,
                      border: v.border ? `1px solid ${v.border}` : 'none',
                      display: 'inline-block'
                    }}
                  />
                  {v.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn--block btn--lg" onClick={handleAdd}>
            Add to cart · {activeVariant}
          </button>
        </div>
      </div>
    </div>
  );
}
