import React, { useEffect, useRef, useState } from 'react';
import { X, Star, Heart, Clock, Calendar, Award, Film, Loader2, AlertCircle } from 'lucide-react';

export default function MovieDetailsModal({
  isOpen,
  movie,
  loading,
  error,
  isFavorite,
  onToggleFavorite,
  onClose
}) {
  const dialogRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [movie?.imdbID]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [isOpen]);

  const hasPoster = movie?.Poster && movie.Poster !== 'N/A' && !imgFailed;

  return (
    <dialog
      ref={dialogRef}
      className="a10-dialog"
      aria-labelledby="a10-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="a10-dialog-top">
        <span className="a10-dialog-kicker">OMDb Movie Details &amp; Ratings</span>
        <button
          type="button"
          className="a10-close-btn"
          onClick={onClose}
          aria-label="Close movie details"
          autoFocus
        >
          <X size={20} />
        </button>
      </div>

      {loading && (
        <div className="a10-modal-state" role="status">
          <Loader2 size={32} className="a10-spin" color="#38bdf8" />
          <p>Fetching full movie metadata &amp; ratings...</p>
        </div>
      )}

      {!loading && error && (
        <div className="a10-modal-error" role="alert">
          <AlertCircle size={22} />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && movie && (
        <div className="a10-details-layout">
          <div className="a10-details-poster-col">
            {hasPoster ? (
              <img
                src={movie.Poster}
                alt={`${movie.Title} poster`}
                className="a10-details-poster"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="a10-poster-fallback a10-details-fallback">
                <Film size={42} color="#64748b" />
                <span>No Poster</span>
              </div>
            )}

            <button
              type="button"
              className={`a10-btn-fav-full ${isFavorite ? 'is-fav' : ''}`}
              onClick={() => onToggleFavorite(movie)}
              aria-pressed={isFavorite}
            >
              <Heart size={16} fill={isFavorite ? '#fff' : 'none'} />
              {isFavorite ? 'Saved in Favorites' : 'Add to Favorites'}
            </button>
          </div>

          <div className="a10-details-info-col">
            <h1 id="a10-modal-title" className="a10-details-title">
              {movie.Title} <span className="a10-details-year">({movie.Year})</span>
            </h1>

            <div className="a10-meta-chips">
              {movie.Rated && movie.Rated !== 'N/A' && <span className="a10-chip">{movie.Rated}</span>}
              {movie.Runtime && movie.Runtime !== 'N/A' && (
                <span className="a10-chip"><Clock size={12} /> {movie.Runtime}</span>
              )}
              {movie.Released && movie.Released !== 'N/A' && (
                <span className="a10-chip"><Calendar size={12} /> {movie.Released}</span>
              )}
              {movie.Genre && movie.Genre !== 'N/A' && <span className="a10-chip">{movie.Genre}</span>}
            </div>

            {/* Ratings Grid */}
            <div className="a10-ratings-grid" aria-label="Movie Ratings">
              <div className="a10-rating-box">
                <span className="a10-rating-source">IMDb Rating</span>
                <strong className="a10-rating-score">
                  <Star size={15} fill="#fbbf24" color="#fbbf24" />{' '}
                  {movie.imdbRating && movie.imdbRating !== 'N/A' ? `${movie.imdbRating} / 10` : 'N/A'}
                </strong>
                {movie.imdbVotes && movie.imdbVotes !== 'N/A' && (
                  <small>{movie.imdbVotes} votes</small>
                )}
              </div>

              {(movie.Ratings || [])
                .filter((r) => r.Source !== 'Internet Movie Database')
                .map((rating) => (
                  <div key={rating.Source} className="a10-rating-box">
                    <span className="a10-rating-source">{rating.Source}</span>
                    <strong className="a10-rating-score">{rating.Value}</strong>
                  </div>
                ))}
            </div>

            <p className="a10-plot">{movie.Plot && movie.Plot !== 'N/A' ? movie.Plot : 'No synopsis available.'}</p>

            <dl className="a10-credits">
              <div>
                <dt>Director</dt>
                <dd>{movie.Director || 'N/A'}</dd>
              </div>
              <div>
                <dt>Cast</dt>
                <dd>{movie.Actors || 'N/A'}</dd>
              </div>
              <div>
                <dt>Language</dt>
                <dd>{movie.Language || 'N/A'}</dd>
              </div>
              {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                <div>
                  <dt>Box Office</dt>
                  <dd>{movie.BoxOffice}</dd>
                </div>
              )}
            </dl>

            {movie.Awards && movie.Awards !== 'N/A' && (
              <div className="a10-awards">
                <Award size={16} color="#fbbf24" />
                <span>{movie.Awards}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
