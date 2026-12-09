import React, { useState, useEffect, useRef } from 'react';
import { X, AlertCircle, Save, Image as ImageIcon, Video } from 'lucide-react';
import { MAX_BLOG_WORDS, countWords, getVideoEmbedInfo } from '../api/blogApi';

const CATEGORIES = [
  'React & Frontend',
  'UI/UX Design',
  'Engineering Culture',
  'Backend & APIs',
  'Tutorials',
  'General'
];

export default function BlogFormModal({ isOpen, initialBlog, onClose, onSubmit, isSubmitting }) {
  const dialogRef = useRef(null);
  const titleRef = useRef(null);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [imageUrl, setImageUrl] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setTitle(initialBlog?.title || '');
      setAuthor(initialBlog?.author || '');
      setCategory(initialBlog?.category || CATEGORIES[0]);
      setImageUrl(initialBlog?.imageUrl || '');
      setVideoUrl(initialBlog?.videoUrl || '');
      setContent(initialBlog?.content || '');
      setErrors({});

      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
      dialog.returnValue = '';
    }
  }, [isOpen, initialBlog]);

  const wordCount = countWords(content);
  const isOverWordLimit = wordCount > MAX_BLOG_WORDS;
  const videoPreview = getVideoEmbedInfo(videoUrl);

  const validate = () => {
    const nextErrors = {};
    if (!title.trim() || title.trim().length < 3) {
      nextErrors.title = 'Enter a blog title of at least 3 characters.';
    }
    if (!author.trim()) {
      nextErrors.author = 'Author name is required.';
    }
    if (!content.trim()) {
      nextErrors.content = 'Blog content cannot be empty.';
    } else if (wordCount > MAX_BLOG_WORDS) {
      nextErrors.content = `Content exceeds the ${MAX_BLOG_WORDS}-word limit (${wordCount} words). Please shorten it.`;
    }
    if (videoUrl.trim() && videoPreview.type === 'invalid') {
      nextErrors.videoUrl = 'Enter a valid http(s) video or YouTube/Vimeo URL.';
    }
    return nextErrors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.title) titleRef.current?.focus();
      return;
    }

    onSubmit({
      title: title.trim(),
      author: author.trim(),
      category,
      imageUrl: imageUrl.trim(),
      videoUrl: videoUrl.trim(),
      content: content.trim()
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="a9-dialog a9-dialog-lg"
      aria-labelledby="a9-form-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="a9-dialog-header">
        <h1 id="a9-form-title" className="a9-dialog-title">
          {initialBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
        </h1>
        <button
          type="button"
          className="a9-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleFormSubmit} noValidate className="a9-form">
        <div className="a9-field">
          <label htmlFor="blog-title" className="a9-label">
            Blog Title <span className="a9-req" aria-hidden="true">*</span>
          </label>
          <input
            ref={titleRef}
            id="blog-title"
            name="title"
            type="text"
            className="a9-input"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
            }}
            placeholder="e.g., Understanding React Server Components"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'blog-title-err' : undefined}
            autoFocus
            required
          />
          {errors.title && (
            <span id="blog-title-err" className="a9-error-msg" role="alert">
              <AlertCircle size={13} /> {errors.title}
            </span>
          )}
        </div>

        <div className="a9-form-row">
          <div className="a9-field">
            <label htmlFor="blog-author" className="a9-label">
              Author <span className="a9-req" aria-hidden="true">*</span>
            </label>
            <input
              id="blog-author"
              name="author"
              type="text"
              className="a9-input"
              value={author}
              onChange={(e) => {
                setAuthor(e.target.value);
                if (errors.author) setErrors((p) => ({ ...p, author: undefined }));
              }}
              placeholder="Your name"
              aria-invalid={Boolean(errors.author)}
              aria-describedby={errors.author ? 'blog-author-err' : undefined}
              required
            />
            {errors.author && (
              <span id="blog-author-err" className="a9-error-msg" role="alert">
                <AlertCircle size={13} /> {errors.author}
              </span>
            )}
          </div>

          <div className="a9-field">
            <label htmlFor="blog-category" className="a9-label">Category</label>
            <select
              id="blog-category"
              name="category"
              className="a9-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="a9-form-row">
          <div className="a9-field">
            <label htmlFor="blog-image" className="a9-label">
              <ImageIcon size={14} /> Image URL (optional)
            </label>
            <input
              id="blog-image"
              name="imageUrl"
              type="url"
              className="a9-input"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/cover.jpg"
            />
          </div>

          <div className="a9-field">
            <label htmlFor="blog-video" className="a9-label">
              <Video size={14} /> Video URL (MP4 / YouTube / Vimeo)
            </label>
            <input
              id="blog-video"
              name="videoUrl"
              type="url"
              className="a9-input"
              value={videoUrl}
              onChange={(e) => {
                setVideoUrl(e.target.value);
                if (errors.videoUrl) setErrors((p) => ({ ...p, videoUrl: undefined }));
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              aria-invalid={Boolean(errors.videoUrl)}
              aria-describedby={errors.videoUrl ? 'blog-video-err' : undefined}
            />
            {errors.videoUrl && (
              <span id="blog-video-err" className="a9-error-msg" role="alert">
                <AlertCircle size={13} /> {errors.videoUrl}
              </span>
            )}
          </div>
        </div>

        <div className="a9-field">
          <div className="a9-label-row">
            <label htmlFor="blog-content" className="a9-label">
              Blog Content (Text) <span className="a9-req" aria-hidden="true">*</span>
            </label>
            <span
              className={`a9-word-counter ${
                isOverWordLimit
                  ? 'counter-danger'
                  : wordCount >= 850
                  ? 'counter-warn'
                  : 'counter-ok'
              }`}
              aria-live="polite"
            >
              {wordCount} / {MAX_BLOG_WORDS} words
            </span>
          </div>
          <textarea
            id="blog-content"
            name="content"
            rows={7}
            className="a9-textarea"
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (errors.content) setErrors((p) => ({ ...p, content: undefined }));
            }}
            placeholder="Write your article text here (maximum 1000 words)..."
            aria-invalid={Boolean(errors.content) || isOverWordLimit}
            aria-describedby="blog-content-help blog-content-err"
            required
          />
          <span id="blog-content-help" className="a9-hint">
            Maximum limit: 1000 words. Paragraphs are preserved when viewing.
          </span>
          {(errors.content || isOverWordLimit) && (
            <span id="blog-content-err" className="a9-error-msg" role="alert">
              <AlertCircle size={13} />{' '}
              {errors.content ||
                `Word limit exceeded by ${wordCount - MAX_BLOG_WORDS} words.`}
            </span>
          )}
        </div>

        <div className="a9-dialog-actions">
          <button type="button" className="a9-btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="a9-btn-primary"
            disabled={isSubmitting || isOverWordLimit}
          >
            <Save size={16} />{' '}
            {isSubmitting
              ? 'Saving...'
              : initialBlog
              ? 'Update Blog'
              : 'Publish Blog'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
