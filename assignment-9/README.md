# Assignment 9: Blog Application using CRUD

## Problem Statement
Develop a Blog Application using React.js and Axios that allows users to create, view, update, and delete blog posts using CRUD operations backed by JSON Server (`db.json` with a `blogs` collection). Blog posts support text, images, and videos with a strict **1000-word maximum content limit**.

## Running the Mock REST API (JSON Server)
From the repository root:
```bash
npm run server:blog
```
Or from `assignment-9/`:
```bash
npm run server
```
This launches JSON Server on `http://localhost:3001` watching `assignment-9/db.json`.

## Features
- **Full CRUD via Axios**: `GET /blogs`, `POST /blogs`, `PUT /blogs/:id`, `DELETE /blogs/:id`.
- **Rich Media Support**: Text paragraphs, cover image URLs, and direct MP4/WebM or YouTube/Vimeo video playback.
- **1000-Word Limit Enforcement**: Live word counter with validation preventing submission beyond 1000 words.
- **Keyword Search**: Instant search across blog titles, authors, categories, and content.
- **Error & State Handling**: Loading spinner while fetching, clear API failure alert with retry & offline preview fallback, and empty-state messaging when no blogs exist.
