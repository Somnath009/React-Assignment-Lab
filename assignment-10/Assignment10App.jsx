import React, { useState, useEffect, useCallback } from 'react';
import {
  Clapperboard,
  Search,
  KeyRound,
  Zap,
  AlertTriangle,
  Loader2,
  Heart,
  Check
} from 'lucide-react';
import { useDebounce } from './hooks/useDebounce';
import { searchMovies, fetchMovieDetails, clearOmdbCache } from './api/omdbApi';
import MovieCard from './components/MovieCard';
import MovieDetailsModal from './components/MovieDetailsModal';
import FavoritesPanel from './components/FavoritesPanel';
import Pagination from './components/Pagination';
import './styles.css';

const FAVORITES_KEY = 'a10_movie_favorites_v1';
const API_KEY_STORAGE = 'a10_omdb_api_key';

const QUICK_SEARCHES = ['Inception', 'Matrix', 'Nolan', 'Drama', 'Avengers'];

export default function Assignment10App() {
  const envApiKey = import.meta.env?.VITE_OMDB_API_KEY || '';
  const [apiKey, setApiKey] = useState(() => {
    try {
      return localStorage.getItem(API_KEY_STORAGE) || envApiKey;
    } catch {
      return envApiKey;
    }
  });
  const [keyInput, setKeyInput] = useState(apiKey);
  const [keySavedToast, setKeySavedToast] = useState(false);

  const [query, setQuery] = useState('a');
  const [mediaType, setMediaType] = useState('');
  const [page, setPage] = useState(1);
  const [activeView, setActiveView] = useState('search'); // 'search' | 'favorites'

  const debouncedQuery = useDebounce(query, 450);

  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchMeta, setSearchMeta] = useState({ fromCache: false, source: 'sample' });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [selectedMovie, setSelectedMovie] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  // Reset to page 1 whenever debounced search query or type filter changes
  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, mediaType]);

  useEffect(() => {
    const controller = new AbortController();

    async function runSearch() {
      if (!debouncedQuery.trim()) {
        setMovies([]);
        setTotalResults(0);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const result = await searchMovies({
          query: debouncedQuery,
          page,
          type: mediaType,
          apiKey,
          signal: controller.signal
        });
        setMovies(result.movies);
        setTotalResults(result.totalResults);
        setSearchMeta({ fromCache: result.fromCache, source: result.source });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Failed to fetch movies from OMDb API.');
        setMovies([]);
        setTotalResults(0);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    runSearch();
    return () => controller.abort();
  }, [debouncedQuery, page, mediaType, apiKey]);

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    const cleaned = keyInput.trim();
    clearOmdbCache();
    setApiKey(cleaned);
    try {
      if (cleaned) localStorage.setItem(API_KEY_STORAGE, cleaned);
      else localStorage.removeItem(API_KEY_STORAGE);
    } catch {
      // Ignore storage errors
    }
    setKeySavedToast(true);
    setTimeout(() => setKeySavedToast(false), 2500);
  };

  const isFavoriteId = useCallback(
    (imdbID) => favorites.some((fav) => fav.imdbID === imdbID),
    [favorites]
  );

  const handleToggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter((f) => f.imdbID !== movie.imdbID);
      }
      return [
        {
          imdbID: movie.imdbID,
          Title: movie.Title,
          Year: movie.Year,
          Type: movie.Type,
          Poster: movie.Poster
        },
        ...prev
      ];
    });
  };

  const handleSelectDetails = async (movie) => {
    setIsDetailsOpen(true);
    setSelectedMovie(movie);
    setDetailsLoading(true);
    setDetailsError(null);

    try {
      const { data } = await fetchMovieDetails({
        imdbID: movie.imdbID,
        apiKey
      });
      setSelectedMovie(data);
    } catch (err) {
      setDetailsError(err.message || 'Could not retrieve movie details.');
    } finally {
      setDetailsLoading(false);
    }
  };

  const isDebouncing = query !== debouncedQuery;

  return (
    <div className="a10-container">
      <header className="a10-header">
        <div className="a10-header-inner">
          <div>
            <div className="a10-eyebrow">
              <Clapperboard size={15} /> Assignment 10 · OMDb API &amp; Debounced Search
            </div>
            <h1 className="a10-title">CineScout Movie Search</h1>
            <p className="a10-subtitle">
              Search movies with 450ms debouncing, AbortController request cancellation, response caching, pagination, ratings, and persistent Favorites.
            </p>
          </div>

          <div className="a10-view-tabs" role="tablist" aria-label="Movie views">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'search'}
              className={`a10-tab-btn ${activeView === 'search' ? 'active' : ''}`}
              onClick={() => setActiveView('search')}
            >
              <Search size={15} /> Discover Movies
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'favorites'}
              className={`a10-tab-btn ${activeView === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveView('favorites')}
            >
              <Heart size={15} /> Favorites ({favorites.length})
            </button>
          </div>
        </div>
      </header>

      <main className="a10-main">
        {/* OMDb API Key & Mode Bar */}
        <section className="a10-key-bar" aria-label="OMDb API configuration">
          <form onSubmit={handleSaveApiKey} className="a10-key-form">
            <label htmlFor="omdb-key-input" className="a10-key-label">
              <KeyRound size={15} color="#38bdf8" />
              <span>OMDb API Key:</span>
            </label>
            <input
              id="omdb-key-input"
              name="omdbApiKey"
              type="text"
              className="a10-input a10-key-input"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Paste your omdbapi.com key (or leave blank for built-in catalog)"
              autocorrect="off"
              autoCapitalize="none"
              spellCheck={false}
            />
            <button type="submit" className="a10-btn-secondary">
              {keySavedToast ? <><Check size={15} /> Applied</> : 'Apply Key'}
            </button>
          </form>

          <div className="a10-opt-badges">
            <span className={`a10-mode-badge ${apiKey ? 'mode-live' : 'mode-sample'}`}>
              {apiKey ? 'Live OMDb API' : 'Offline OMDb Catalog'}
            </span>
            <span className="a10-opt-pill">
              <Zap size={13} />
              {isDebouncing
                ? 'Debouncing (450ms)...'
                : searchMeta.fromCache
                ? 'Cache Hit (0ms)'
                : 'Ready'}
            </span>
          </div>
        </section>

        {/* Favorites Quick Strip / Select From Favorites */}
        <FavoritesPanel
          favorites={favorites}
          onSelectMovie={handleSelectDetails}
          onRemoveFavorite={handleToggleFavorite}
        />

        {activeView === 'favorites' ? (
          favorites.length === 0 ? (
            <div className="a10-empty-state">
              You have no saved favorite movies yet. Switch to Discover Movies and click the heart icon on any poster.
            </div>
          ) : (
            <section className="a10-grid" aria-label="Favorite movies grid">
              {favorites.map((fav) => (
                <MovieCard
                  key={fav.imdbID}
                  movie={fav}
                  isFavorite={true}
                  onToggleFavorite={handleToggleFavorite}
                  onSelectDetails={handleSelectDetails}
                />
              ))}
            </section>
          )
        ) : (
          <>
            {/* Search & Filter Controls */}
            <search className="a10-search-panel" aria-label="Search movies">
              <div className="a10-search-row">
                <div className="a10-search-wrap">
                  <Search size={18} className="a10-search-icon" aria-hidden="true" />
                  <label htmlFor="movie-search-input" className="visually-hidden">
                    Search movie titles
                  </label>
                  <input
                    id="movie-search-input"
                    name="movieQuery"
                    type="search"
                    className="a10-input a10-search-input"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search movies, series, or episodes (e.g., Inception, Matrix)..."
                  />
                </div>

                <div>
                  <label htmlFor="movie-type-select" className="visually-hidden">
                    Filter by media type
                  </label>
                  <select
                    id="movie-type-select"
                    name="mediaType"
                    className="a10-select"
                    value={mediaType}
                    onChange={(e) => setMediaType(e.target.value)}
                  >
                    <option value="">All Types</option>
                    <option value="movie">Movies</option>
                    <option value="series">Series</option>
                    <option value="episode">Episodes</option>
                  </select>
                </div>
              </div>

              <div className="a10-quick-row">
                <span className="a10-quick-label">Quick try:</span>
                {QUICK_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="a10-quick-chip"
                    onClick={() => setQuery(term)}
                  >
                    {term}
                  </button>
                ))}
                {totalResults > 0 && (
                  <span className="a10-result-count">
                    {totalResults.toLocaleString()} results · Page {page} of {Math.ceil(totalResults / 10)}
                  </span>
                )}
              </div>
            </search>

            {error && (
              <div className="a10-error-box" role="alert">
                <AlertTriangle size={20} />
                <div>
                  <strong>OMDb Search Error:</strong> {error}
                </div>
              </div>
            )}

            {loading && (
              <div className="a10-loading-box" role="status">
                <Loader2 size={34} className="a10-spin" color="#38bdf8" />
                <p>Searching OMDb for &ldquo;{debouncedQuery}&rdquo;...</p>
              </div>
            )}

            {!loading && !error && movies.length === 0 && (
              <div className="a10-empty-state">
                {debouncedQuery.trim()
                  ? `No movies found for "${debouncedQuery}". Try another title or keyword.`
                  : 'Enter a movie title above to start searching.'}
              </div>
            )}

            {!loading && movies.length > 0 && (
              <>
                <section className="a10-grid" aria-label="Movie search results">
                  {movies.map((movie) => (
                    <MovieCard
                      key={movie.imdbID}
                      movie={movie}
                      isFavorite={isFavoriteId(movie.imdbID)}
                      onToggleFavorite={handleToggleFavorite}
                      onSelectDetails={handleSelectDetails}
                    />
                  ))}
                </section>

                <Pagination
                  currentPage={page}
                  totalResults={totalResults}
                  pageSize={10}
                  onPageChange={(nextPage) => setPage(nextPage)}
                />
              </>
            )}
          </>
        )}
      </main>

      <MovieDetailsModal
        isOpen={isDetailsOpen}
        movie={selectedMovie}
        loading={detailsLoading}
        error={detailsError}
        isFavorite={selectedMovie ? isFavoriteId(selectedMovie.imdbID) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setIsDetailsOpen(false)}
      />
    </div>
  );
}
