import React from 'react';
import { Star, ShoppingCart, Eye } from 'lucide-react';

export default function ProductCard({ product, quantityInCart, onAddToCart, onViewDetails }) {
  return (
    <article className="a12-card">
      <div className="a12-card-img-wrap" onClick={() => onViewDetails(product)}>
        <img
          src={product.image}
          alt={product.title}
          className="a12-card-img"
          loading="lazy"
        />
        <span className="a12-cat-chip">{product.category}</span>
        {product.rating?.rate && (
          <span className="a12-rate-chip">
            <Star size={12} fill="#fbbf24" color="#fbbf24" /> {product.rating.rate}
          </span>
        )}
      </div>

      <div className="a12-card-body">
        <h2 className="a12-card-title">{product.title}</h2>
        <p className="a12-card-desc">{product.description}</p>

        <div className="a12-card-price-row">
          <span className="a12-price">${Number(product.price).toFixed(2)}</span>
          <span className="a12-reviews">({product.rating?.count ?? 0} reviews)</span>
        </div>

        <div className="a12-card-actions">
          <button
            type="button"
            className="a12-btn-outline"
            onClick={() => onViewDetails(product)}
          >
            <Eye size={15} /> Details
          </button>
          <button
            type="button"
            className="a12-btn-primary"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={15} />
            {quantityInCart > 0 ? `Add (${quantityInCart})` : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  );
}
