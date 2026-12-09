import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Search, RefreshCw, AlertTriangle, Loader2, PackageOpen, RotateCcw } from 'lucide-react';
import {
  fetchProducts,
  selectProductCategories,
  selectFilteredSortedProducts,
  selectProductsMeta,
  setSearchQuery,
  setSelectedCategory,
  setSortBy,
  setMinRating,
  resetFilters,
  loadFallbackCatalog
} from '../store/productsSlice';
import { addToCart, selectCartItems } from '../store/cartSlice';
import ProductCard from '../components/ProductCard';
import ProductDetailsModal from '../components/ProductDetailsModal';

export default function ShopPage() {
  const dispatch = useDispatch();
  const categories = useSelector(selectProductCategories);
  const products = useSelector(selectFilteredSortedProducts);
  const meta = useSelector(selectProductsMeta);
  const cartItems = useSelector(selectCartItems);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    if (meta.status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [meta.status, dispatch]);

  const getCartQty = (id) => cartItems.find((item) => item.id === id)?.quantity || 0;

  return (
    <div className="a12-page">
      <section className="a12-hero">
        <div className="a12-eyebrow">
          Assignment 12 · Redux Toolkit E-Commerce (Fake Store API)
        </div>
        <h1 className="a12-title">ReduxMart Storefront</h1>
        <p className="a12-subtitle">
          Powered by <code>configureStore</code>, <code>createEntityAdapter</code>,{' '}
          <code>createAsyncThunk</code>, memoized selectors, custom analytics middleware, and localStorage persistence.
        </p>
      </section>

      {/* Search, Category, Rating & Sort Controls */}
      <section className="a12-controls" aria-label="Product search and filters">
        <search className="a12-search-row">
          <div className="a12-search-wrap">
            <Search size={17} className="a12-search-icon" aria-hidden="true" />
            <label htmlFor="a12-search" className="visually-hidden">Search products</label>
            <input
              id="a12-search"
              type="search"
              className="a12-input a12-search-input"
              value={meta.searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search Fake Store products by title or description..."
            />
          </div>

          <div className="a12-select-group">
            <label htmlFor="a12-sort" className="visually-hidden">Sort products</label>
            <select
              id="a12-sort"
              className="a12-select"
              value={meta.sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="title-asc">Name: A to Z</option>
            </select>

            <label htmlFor="a12-rating-filter" className="visually-hidden">Minimum rating</label>
            <select
              id="a12-rating-filter"
              className="a12-select"
              value={meta.minRating}
              onChange={(e) => dispatch(setMinRating(e.target.value))}
            >
              <option value={0}>All Ratings</option>
              <option value={3}>3★ &amp; above</option>
              <option value={4}>4★ &amp; above</option>
            </select>

            <button
              type="button"
              className="a12-btn-outline"
              onClick={() => dispatch(resetFilters())}
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        </search>

        <div className="a12-cat-pills" role="group" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`a12-cat-pill ${meta.selectedCategory === cat ? 'active' : ''}`}
              onClick={() => dispatch(setSelectedCategory(cat))}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Async Request States: Loading / Error / Empty / Success */}
      {meta.status === 'loading' && (
        <div className="a12-state-box" role="status">
          <Loader2 size={36} className="a12-spin" color="#38bdf8" />
          <p className="a12-state-title">Fetching products from Fake Store API...</p>
        </div>
      )}

      {meta.status === 'failed' && (
        <div className="a12-error-box" role="alert">
          <div className="a12-error-head">
            <AlertTriangle size={22} />
            <div>
              <strong>Failed to load Fake Store API</strong>
              <p>{meta.error}</p>
            </div>
          </div>
          <div className="a12-error-actions">
            <button
              type="button"
              className="a12-btn-outline"
              onClick={() => dispatch(fetchProducts())}
            >
              <RefreshCw size={15} /> Retry API
            </button>
            <button
              type="button"
              className="a12-btn-primary"
              onClick={() => dispatch(loadFallbackCatalog())}
            >
              Load Offline Sample Catalog
            </button>
          </div>
        </div>
      )}

      {meta.status === 'succeeded' && products.length === 0 && (
        <div className="a12-state-box">
          <PackageOpen size={38} color="#64748b" />
          <p className="a12-state-title">No matching products found</p>
          <p className="a12-state-sub">
            Try clearing your search query or selecting a different category/rating filter.
          </p>
          <button
            type="button"
            className="a12-btn-outline"
            onClick={() => dispatch(resetFilters())}
          >
            Clear Filters
          </button>
        </div>
      )}

      {meta.status === 'succeeded' && products.length > 0 && (
        <section className="a12-grid" aria-label="Product catalog">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantityInCart={getCartQty(product.id)}
              onAddToCart={(prod) => dispatch(addToCart(prod))}
              onViewDetails={(prod) => setSelectedProduct(prod)}
            />
          ))}
        </section>
      )}

      <ProductDetailsModal
        product={selectedProduct}
        quantityInCart={selectedProduct ? getCartQty(selectedProduct.id) : 0}
        onAddToCart={(prod) => dispatch(addToCart(prod))}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
