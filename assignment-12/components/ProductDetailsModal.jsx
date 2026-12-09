import React, { useEffect, useRef } from 'react';
import { X, Star, ShoppingCart } from 'lucide-react';

export default function ProductDetailsModal({ product, quantityInCart, onAddToCart, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [product]);

  return (
    <dialog
      ref={dialogRef}
      className="a12-dialog"
      aria-labelledby="a12-prod-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      {product && (
        <>
          <div className="a12-dialog-head">
            <span className="a12-cat-chip-inline">{product.category}</span>
            <button
              type="button"
              className="a12-close-btn"
              onClick={onClose}
              aria-label="Close product details"
              autoFocus
            >
              <X size={20} />
            </button>
          </div>

          <div className="a12-detail-grid">
            <div className="a12-detail-img-box">
              <img src={product.image} alt={product.title} className="a12-detail-img" />
            </div>

            <div className="a12-detail-info">
              <h1 id="a12-prod-title" className="a12-detail-title">{product.title}</h1>

              <div className="a12-detail-rating">
                <Star size={16} fill="#fbbf24" color="#fbbf24" />
                <strong>{product.rating?.rate ?? 'N/A'}</strong>
                <span>({product.rating?.count ?? 0} customer ratings)</span>
              </div>

              <div className="a12-detail-price">${Number(product.price).toFixed(2)}</div>

              <p className="a12-detail-desc">{product.description}</p>

              <div className="a12-detail-actions">
                <button
                  type="button"
                  className="a12-btn-primary"
                  onClick={() => onAddToCart(product)}
                >
                  <ShoppingCart size={16} />
                  {quantityInCart > 0
                    ? `Add Another (${quantityInCart} in cart)`
                    : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
