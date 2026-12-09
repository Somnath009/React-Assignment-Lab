import React from 'react';
import { Heart, Trash2, ExternalLink, Film } from 'lucide-react';

export default function FavoritesPanel({ favorites, onSelectMovie, onRemoveFavorite }) {
  return (
    <section className="a10-fav-panel" aria-labelledby="a10-fav-heading">
      <div className="a10-fav-header">
        <h2 id="a10-fav-heading">
          <Heart size={18} fill="#f43f5e" color="#f43f5e" /> Saved Favorites ({favorites.length})
        </h2>
        <span className="a10-fav-hint">Select any favorite to view details &amp; ratings</span>
      </div>

      {favorites.length === 0 ? (
        <div className="a10-fav-empty">
          No favorite movies saved yet. Click the heart icon on any movie card to add it here.
        </div>
      ) : (
        <div className="a10-fav-strip">
          {favorites.map((fav) => (
            <div key={fav.imdbID} className="a10-fav-item">
              <button
                type="button"
                className="a10-fav-select"
                onClick={() => onSelectMovie(fav)}
                title={`Select ${fav.Title}`}
              >
                {fav.Poster && fav.Poster !== 'N/A' ? (
                  <img src={fav.Poster} alt="" className="a10-fav-thumb" />
                ) : (
                  <span className="a10-fav-thumb-empty"><Film size={16} /></span>
                )}
                <span className="a10-fav-meta">
                  <strong>{fav.Title}</strong>
                  <small>{fav.Year} · {fav.Type || 'movie'}</small>
                </span>
                <ExternalLink size={14} className="a10-fav-open" />
              </button>

              <button
                type="button"
                className="a10-fav-remove"
                onClick={() => onRemoveFavorite(fav)}
                aria-label={`Remove ${fav.Title} from favorites`}
                title="Remove from favorites"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
