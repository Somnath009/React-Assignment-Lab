# Assignment 10: Movie Search Application

## Problem Statement
Create a movie search application using the OMDb API with debouncing and search optimization.

## Features
- **Debounced Movie Search**: Custom `useDebounce` hook (450ms) paired with `AbortController` request cancellation and in-memory caching.
- **Movie Details & Ratings**: Modal displaying full plot synopsis, cast, director, runtime, awards, box office, IMDb Rating, Rotten Tomatoes, and Metacritic scores.
- **Posters**: High-contrast poster cards with graceful fallback placeholders when unavailable.
- **Pagination**: Multi-page navigation across OMDb search results (10 items per page).
- **Favorites**: Add/remove favorite movies persisted in `localStorage` and select any saved favorite to open its full details.
- **OMDb API Key Support**: Enter an OMDb API key in the UI or via `VITE_OMDB_API_KEY`; works immediately with an offline OMDb-formatted catalog when no key is configured.
