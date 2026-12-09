import React, { useState } from 'react';
import { Heart, Film, Star, Info } from 'lucide-react';

export default function MovieCard({ movie, isFavorite, onToggleFavorite, onSelectDetails }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasPoster = movie.Poster && movie.Poster !== 'N/A' && !imgFailed;

  return (
    <article className="a10-card">
      <div className="a10-poster-wrap" onClick={() => onSelectDetails(movie)}>
        {hasPoster ? (
          <img
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            className="a10-poster"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="a10-poster-fallback">
            <Film size={36} color="#64748b" />
            <span>Poster Unavailable</span>
          </div>
        )}

        <span className="a10-type-tag">{movie.Type || 'movie'}</span>

        {movie.imdbRating && movie.imdbRating !== 'N/A' && (
          <span className="a10-rating-tag">
            <Star size={12} fill="#fbbf24" color="#fbbf24" /> {movie.imdbRating}
          </span>
        )}

        <button
          type="button"
          className={`a10-fav-fab ${isFavorite ? 'is-fav' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(movie);
          }}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${movie.Title} from favorites` : `Add ${movie.Title} to favorites`}
          title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
        >
          <Heart size={16} fill={isFavorite ? '#f43f5e' : 'none'} />
        </button>
      </div>

      <div className="a10-card-body">
        <div className="a10-card-year">{movie.Year} · {movie.imdbID}</div>
        <h2 className="a10-card-title">{movie.Title}</h2>

        <div className="a10-card-actions">
          <button
            type="button"
            className="a10-btn-details"
            onClick={() => onSelectDetails(movie)}
          >
            <Info size={15} /> Details &amp; Ratings
          </button>
        </div>
      </div>
    </article>
  );
}
