import React, { useEffect, useRef } from 'react';
import { X, Pencil, Trash2, User, Calendar, FileText } from 'lucide-react';
import { countWords, getVideoEmbedInfo } from '../api/blogApi';

export default function BlogViewModal({ blog, onClose, onEdit, onDelete }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (blog) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [blog]);

  if (!blog) {
    return <dialog ref={dialogRef} className="a9-dialog" />;
  }

  const words = countWords(blog.content);
  const videoInfo = getVideoEmbedInfo(blog.videoUrl);
  const paragraphs = String(blog.content || '')
    .split(/\n+/)
    .filter((p) => p.trim().length > 0);

  return (
    <dialog
      ref={dialogRef}
      className="a9-dialog a9-dialog-xl"
      aria-labelledby="a9-view-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="a9-dialog-header">
        <div>
          <span className="a9-cat-badge">{blog.category || 'General'}</span>
        </div>
        <button
          type="button"
          className="a9-close-btn"
          onClick={onClose}
          aria-label="Close blog viewer"
          autoFocus
        >
          <X size={20} />
        </button>
      </div>

      <article className="a9-reader">
        <h1 id="a9-view-title" className="a9-reader-title">{blog.title}</h1>

        <div className="a9-reader-meta">
          <span><User size={15} /> {blog.author || 'Anonymous'}</span>
          <span>
            <Calendar size={15} />{' '}
            {blog.updatedAt ? new Date(blog.updatedAt).toLocaleString() : 'Recently'}
          </span>
          <span><FileText size={15} /> {words} / 1000 words</span>
        </div>

        {blog.imageUrl && (
          <figure className="a9-reader-figure">
            <img src={blog.imageUrl} alt={blog.title} className="a9-reader-img" />
          </figure>
        )}

        <div className="a9-reader-content">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {videoInfo.type === 'iframe' && (
          <div className="a9-video-wrap">
            <h2 className="a9-media-heading">Attached Video</h2>
            <div className="a9-iframe-box">
              <iframe
                src={videoInfo.src}
                title={`Video for ${blog.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {videoInfo.type === 'video' && (
          <div className="a9-video-wrap">
            <h2 className="a9-media-heading">Attached Video</h2>
            <video className="a9-native-video" controls src={videoInfo.src}>
              Your browser does not support HTML video playback.
            </video>
          </div>
        )}
      </article>

      <div className="a9-dialog-actions">
        <button
          type="button"
          className="a9-btn-danger-outline"
          onClick={() => {
            onClose();
            onDelete(blog);
          }}
        >
          <Trash2 size={15} /> Delete
        </button>
        <button
          type="button"
          className="a9-btn-primary"
          onClick={() => {
            onClose();
            onEdit(blog);
          }}
        >
          <Pencil size={15} /> Edit Post
        </button>
      </div>
    </dialog>
  );
}
