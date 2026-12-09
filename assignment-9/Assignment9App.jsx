import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  BookOpen,
  Plus,
  Search,
  RefreshCw,
  AlertTriangle,
  Loader2,
  Database,
  FileText
} from 'lucide-react';
import {
  BLOG_API_BASE_URL,
  fetchBlogs,
  createBlog,
  updateBlog,
  deleteBlog
} from './api/blogApi';
import fallbackSeed from './db.json';
import BlogCard from './components/BlogCard';
import BlogFormModal from './components/BlogFormModal';
import BlogViewModal from './components/BlogViewModal';
import './styles.css';

export default function Assignment9App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [offlineMode, setOfflineMode] = useState(false);

  const [searchKeyword, setSearchKeyword] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [viewingBlog, setViewingBlog] = useState(null);
  const [deletingBlog, setDeletingBlog] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const deleteDialogRef = useRef(null);

  const loadBlogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    setOfflineMode(false);
    try {
      const data = await fetchBlogs();
      setBlogs(
        [...data].sort((a, b) =>
          String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
        )
      );
    } catch (err) {
      const reason = err?.response?.status
        ? `HTTP ${err.response.status}: ${err.response.statusText || 'Request failed'}`
        : err?.message || 'Unable to reach JSON Server REST API';
      setError(
        `Failed to fetch blogs from JSON Server (${BLOG_API_BASE_URL}/blogs). ${reason}.`
      );
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBlogs();
  }, [loadBlogs]);

  useEffect(() => {
    const dialog = deleteDialogRef.current;
    if (!dialog) return;
    if (deletingBlog && !dialog.open) {
      dialog.showModal();
    } else if (!deletingBlog && dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [deletingBlog]);

  const enableOfflinePreview = () => {
    setOfflineMode(true);
    setError(null);
    setBlogs(fallbackSeed.blogs || []);
  };

  const filteredBlogs = useMemo(() => {
    const q = searchKeyword.trim().toLowerCase();
    if (!q) return blogs;
    return blogs.filter((blog) => {
      const haystack = `${blog.title} ${blog.author} ${blog.category} ${blog.content}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [blogs, searchKeyword]);

  const handleOpenCreate = () => {
    setEditingBlog(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (blog) => {
    setEditingBlog(blog);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    setError(null);
    const now = new Date().toISOString();

    try {
      if (editingBlog) {
        const updatedPayload = {
          ...editingBlog,
          ...formData,
          updatedAt: now
        };
        const saved = offlineMode
          ? updatedPayload
          : await updateBlog(editingBlog.id, updatedPayload);
        setBlogs((prev) =>
          prev.map((item) => (item.id === editingBlog.id ? saved : item))
        );
      } else {
        const newPayload = {
          id: `blog-${Date.now()}`,
          ...formData,
          createdAt: now,
          updatedAt: now
        };
        const created = offlineMode ? newPayload : await createBlog(newPayload);
        setBlogs((prev) => [created, ...prev]);
      }
      setIsFormOpen(false);
      setEditingBlog(null);
    } catch (err) {
      setError(
        `API ${editingBlog ? 'update' : 'create'} request failed: ${
          err?.message || 'Unknown error'
        }`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingBlog) return;
    const targetId = deletingBlog.id;
    setIsSubmitting(true);
    setError(null);

    try {
      if (!offlineMode) {
        await deleteBlog(targetId);
      }
      setBlogs((prev) => prev.filter((item) => item.id !== targetId));
      setDeletingBlog(null);
    } catch (err) {
      setError(`API delete request failed: ${err?.message || 'Unknown error'}`);
      setDeletingBlog(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="a9-container">
      <header className="a9-header">
        <div className="a9-header-inner">
          <div>
            <div className="a9-eyebrow">
              <BookOpen size={15} /> Assignment 9 · CRUD Blog Platform (Axios + JSON Server)
            </div>
            <h1 className="a9-title">TechPulse Blog Studio</h1>
            <p className="a9-subtitle">
              Create, read, update, and delete rich blog posts with text, images, and videos—enforcing a 1000-word limit backed by JSON Server REST API.
            </p>
          </div>

          <div className="a9-header-actions">
            <span className={`a9-api-pill ${offlineMode ? 'pill-offline' : error ? 'pill-error' : 'pill-live'}`}>
              <Database size={14} />
              {offlineMode
                ? 'Offline Preview Mode'
                : error
                ? 'JSON Server Offline'
                : `REST API: ${BLOG_API_BASE_URL}`}
            </span>

            <button
              type="button"
              className="a9-btn-primary"
              onClick={handleOpenCreate}
            >
              <Plus size={18} /> Add Blog
            </button>
          </div>
        </div>
      </header>

      <main className="a9-main">
        <search className="a9-toolbar" aria-label="Search blogs">
          <div className="a9-search-wrap">
            <Search size={18} className="a9-search-icon" aria-hidden="true" />
            <label htmlFor="a9-search-input" className="visually-hidden">
              Search blogs by keyword
            </label>
            <input
              id="a9-search-input"
              name="keyword"
              type="search"
              className="a9-input a9-search-input"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Search blog by keyword (title, author, category, content)..."
            />
          </div>

          <button
            type="button"
            className="a9-btn-secondary"
            onClick={loadBlogs}
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? 'a9-spin' : ''} /> Refresh API
          </button>
        </search>

        {/* Error Message when API request fails */}
        {error && (
          <div className="a9-error-banner" role="alert">
            <div className="a9-error-head">
              <AlertTriangle size={20} />
              <div>
                <strong>API Request Failed</strong>
                <p>{error}</p>
                <p className="a9-error-cmd">
                  Start JSON Server locally: <code>npx json-server --watch assignment-9/db.json --port 3001</code>
                </p>
              </div>
            </div>
            <div className="a9-error-actions">
              <button type="button" className="a9-btn-secondary" onClick={loadBlogs}>
                <RefreshCw size={15} /> Retry API
              </button>
              <button type="button" className="a9-btn-primary" onClick={enableOfflinePreview}>
                Use Offline db.json Preview
              </button>
            </div>
          </div>
        )}

        {/* Loading indicator while fetching data */}
        {loading && (
          <div className="a9-state-box" role="status" aria-live="polite">
            <Loader2 size={36} className="a9-spin" color="#38bdf8" />
            <p className="a9-state-title">Loading blogs from JSON Server...</p>
          </div>
        )}

        {/* Appropriate message when no blogs are available */}
        {!loading && !error && filteredBlogs.length === 0 && (
          <div className="a9-state-box">
            <FileText size={38} color="#64748b" />
            <p className="a9-state-title">No blogs are available</p>
            <p className="a9-state-sub">
              {searchKeyword.trim()
                ? `No blog posts matched "${searchKeyword}". Try a different keyword or clear the search.`
                : 'Your blogs collection is currently empty. Click "Add Blog" to publish the first post.'}
            </p>
          </div>
        )}

        {/* Blog Grid */}
        {!loading && filteredBlogs.length > 0 && (
          <section className="a9-grid" aria-label="Blog posts">
            {filteredBlogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                onView={(b) => setViewingBlog(b)}
                onEdit={handleOpenEdit}
                onDelete={(b) => setDeletingBlog(b)}
              />
            ))}
          </section>
        )}
      </main>

      <BlogFormModal
        isOpen={isFormOpen}
        initialBlog={editingBlog}
        onClose={() => {
          setIsFormOpen(false);
          setEditingBlog(null);
        }}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
      />

      <BlogViewModal
        blog={viewingBlog}
        onClose={() => setViewingBlog(null)}
        onEdit={handleOpenEdit}
        onDelete={(b) => setDeletingBlog(b)}
      />

      <dialog
        ref={deleteDialogRef}
        className="a9-dialog a9-dialog-sm"
        aria-labelledby="a9-del-title"
        onCancel={(e) => {
          e.preventDefault();
          setDeletingBlog(null);
        }}
      >
        <h1 id="a9-del-title" className="a9-dialog-title">Delete Blog Post?</h1>
        <p className="a9-del-copy">
          Are you sure you want to permanently delete{' '}
          <strong>{deletingBlog?.title}</strong>? This action cannot be undone.
        </p>
        <div className="a9-dialog-actions">
          <button
            type="button"
            className="a9-btn-secondary"
            onClick={() => setDeletingBlog(null)}
            autoFocus
          >
            Cancel
          </button>
          <button
            type="button"
            className="a9-btn-danger"
            onClick={handleConfirmDelete}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Deleting...' : 'Delete Blog'}
          </button>
        </div>
      </dialog>
    </div>
  );
}
