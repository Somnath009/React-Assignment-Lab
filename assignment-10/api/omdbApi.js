import { SAMPLE_OMDB_MOVIES } from '../data/sampleMovies';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const searchCache = new Map();
const detailsCache = new Map();

export function clearOmdbCache() {
  searchCache.clear();
  detailsCache.clear();
}

function searchSampleMovies(query, page = 1, type = '') {
  const q = query.trim().toLowerCase();
  const matches = SAMPLE_OMDB_MOVIES.filter((movie) => {
    const matchesType = !type || movie.Type === type;
    const matchesQuery =
      !q ||
      movie.Title.toLowerCase().includes(q) ||
      movie.Genre.toLowerCase().includes(q) ||
      movie.Director.toLowerCase().includes(q) ||
      movie.Actors.toLowerCase().includes(q) ||
      movie.Year.includes(q);
    return matchesType && matchesQuery;
  });

  const pageSize = 10;
  const start = (page - 1) * pageSize;
  const slice = matches.slice(start, start + pageSize);

  return {
    movies: slice,
    totalResults: matches.length,
    fromCache: false,
    source: 'sample'
  };
}

/**
 * Search movies using OMDb API (`?s=...&page=...`) with response caching and AbortSignal.
 * Falls back to the built-in OMDb-formatted catalog only when no API key is provided.
 */
export async function searchMovies({ query, page = 1, type = '', apiKey = '', signal }) {
  const trimmed = query.trim();
  if (!trimmed) {
    return { movies: [], totalResults: 0, fromCache: false, source: apiKey ? 'omdb' : 'sample' };
  }

  if (!apiKey) {
    return searchSampleMovies(trimmed, page, type);
  }

  const cacheKey = `${apiKey}:${trimmed.toLowerCase()}:${type}:${page}`;
  if (searchCache.has(cacheKey)) {
    return { ...searchCache.get(cacheKey), fromCache: true };
  }

  const params = new URLSearchParams({
    apikey: apiKey,
    s: trimmed,
    page: String(page)
  });
  if (type) params.set('type', type);

  const response = await fetch(`${OMDB_BASE_URL}?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`OMDb HTTP error ${response.status}`);
  }

  const data = await response.json();
  if (data.Response === 'False') {
    if (data.Error === 'Movie not found!') {
      const emptyResult = { movies: [], totalResults: 0, fromCache: false, source: 'omdb' };
      searchCache.set(cacheKey, emptyResult);
      return emptyResult;
    }
    throw new Error(data.Error || 'OMDb API returned an error.');
  }

  const result = {
    movies: data.Search || [],
    totalResults: Number(data.totalResults || 0),
    fromCache: false,
    source: 'omdb'
  };
  searchCache.set(cacheKey, result);
  return result;
}

/**
 * Fetch detailed movie metadata and ratings by `imdbID` (`?i=...&plot=full`).
 */
export async function fetchMovieDetails({ imdbID, apiKey = '', signal }) {
  if (!imdbID) return null;

  const sampleMatch = SAMPLE_OMDB_MOVIES.find((m) => m.imdbID === imdbID);
  if (!apiKey) {
    if (!sampleMatch) throw new Error('Movie details not found in sample catalog.');
    return { data: sampleMatch, fromCache: false };
  }

  const cacheKey = `${apiKey}:${imdbID}`;
  if (detailsCache.has(cacheKey)) {
    return { data: detailsCache.get(cacheKey), fromCache: true };
  }

  const params = new URLSearchParams({
    apikey: apiKey,
    i: imdbID,
    plot: 'full'
  });

  const response = await fetch(`${OMDB_BASE_URL}?${params.toString()}`, { signal });
  if (!response.ok) {
    throw new Error(`OMDb HTTP error ${response.status}`);
  }

  const data = await response.json();
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Could not load movie details.');
  }

  detailsCache.set(cacheKey, data);
  return { data, fromCache: false };
}
