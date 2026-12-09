import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ currentPage, totalResults, pageSize = 10, onPageChange }) {
  const totalPages = Math.ceil(totalResults / pageSize);
  if (totalPages <= 1) return null;

  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + 4);
  const pages = [];
  for (let p = startPage; p <= endPage; p += 1) {
    pages.push(p);
  }

  return (
    <nav className="a10-pagination" aria-label="Movie search results pagination">
      <button
        type="button"
        className="a10-page-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={16} /> Prev
      </button>

      <div className="a10-page-numbers">
        {startPage > 1 && (
          <>
            <button type="button" className="a10-page-num" onClick={() => onPageChange(1)}>
              1
            </button>
            {startPage > 2 && <span className="a10-page-dots">…</span>}
          </>
        )}

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={`a10-page-num ${p === currentPage ? 'active' : ''}`}
            aria-current={p === currentPage ? 'page' : undefined}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="a10-page-dots">…</span>}
            <button type="button" className="a10-page-num" onClick={() => onPageChange(totalPages)}>
              {totalPages}
            </button>
          </>
        )}
      </div>

      <button
        type="button"
        className="a10-page-btn"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next <ChevronRight size={16} />
      </button>
    </nav>
  );
}
