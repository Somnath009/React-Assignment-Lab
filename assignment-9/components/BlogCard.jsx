import React from 'react';
import { Eye, Pencil, Trash2, Video, Image as ImageIcon, Calendar, User } from 'lucide-react';
import { countWords } from '../api/blogApi';

export default function BlogCard({ blog, onView, onEdit, onDelete }) {
  const words = countWords(blog.content);
  const formattedDate = blog.updatedAt
    ? new Date(blog.updatedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    : 'Recent';

  return (
    <article className="a9-card">
      <div className="a9-card-media">
        {blog.imageUrl ? (
          <img
            src={blog.imageUrl}
            alt={blog.title}
            className="a9-card-img"
            loading="lazy"
          />
        ) : (
          <div className="a9-card-placeholder">
            <ImageIcon size={32} color="#64748b" />
            <span>Text &amp; Media Post</span>
          </div>
        )}
        <div className="a9-card-badges">
          <span className="a9-cat-badge">{blog.category || 'General'}</span>
          {blog.videoUrl && (
            <span className="a9-video-badge">
              <Video size={13} /> Video
            </span>
          )}
        </div>
      </div>

      <div className="a9-card-body">
        <div className="a9-card-meta">
          <span><User size={13} /> {blog.author || 'Anonymous'}</span>
          <span><Calendar size={13} /> {formattedDate}</span>
        </div>

        <h2 className="a9-card-title">{blog.title}</h2>
        <p className="a9-card-excerpt">{blog.content}</p>

        <div className="a9-card-footer">
          <span className="a9-word-pill">{words} / 1000 words</span>

          <div className="a9-card-actions">
            <button
              type="button"
              className="a9-icon-btn a9-btn-view"
              onClick={() => onView(blog)}
              aria-label={`View ${blog.title}`}
              title="View full post"
            >
              <Eye size={16} /> View
            </button>
            <button
              type="button"
              className="a9-icon-btn a9-btn-edit"
              onClick={() => onEdit(blog)}
              aria-label={`Edit ${blog.title}`}
              title="Edit post"
            >
              <Pencil size={15} />
            </button>
            <button
              type="button"
              className="a9-icon-btn a9-btn-del"
              onClick={() => onDelete(blog)}
              aria-label={`Delete ${blog.title}`}
              title="Delete post"
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
