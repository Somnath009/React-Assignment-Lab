import axios from 'axios';

export const MAX_BLOG_WORDS = 1000;

export const BLOG_API_BASE_URL =
  import.meta.env?.VITE_BLOG_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: BLOG_API_BASE_URL,
  timeout: 4500,
  headers: {
    'Content-Type': 'application/json'
  }
});

export function countWords(text) {
  const trimmed = String(text || '').trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function getVideoEmbedInfo(rawUrl) {
  const url = String(rawUrl || '').trim();
  if (!url) return { type: 'none', src: '' };

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const videoId = parsed.searchParams.get('v');
      if (videoId) {
        return {
          type: 'iframe',
          src: `https://www.youtube.com/embed/${videoId}`
        };
      }
      if (parsed.pathname.startsWith('/embed/')) {
        return { type: 'iframe', src: url };
      }
    }

    if (host === 'youtu.be') {
      const videoId = parsed.pathname.slice(1);
      if (videoId) {
        return {
          type: 'iframe',
          src: `https://www.youtube.com/embed/${videoId}`
        };
      }
    }

    if (host === 'vimeo.com') {
      const vimeoId = parsed.pathname.replace('/', '');
      if (vimeoId && /^\d+$/.test(vimeoId)) {
        return {
          type: 'iframe',
          src: `https://player.vimeo.com/video/${vimeoId}`
        };
      }
    }
  } catch {
    return { type: 'invalid', src: '' };
  }

  return { type: 'video', src: url };
}

export async function fetchBlogs() {
  const response = await apiClient.get('/blogs');
  return Array.isArray(response.data) ? response.data : [];
}

export async function createBlog(payload) {
  const response = await apiClient.post('/blogs', payload);
  return response.data;
}

export async function updateBlog(id, payload) {
  const response = await apiClient.put(`/blogs/${encodeURIComponent(id)}`, payload);
  return response.data;
}

export async function deleteBlog(id) {
  await apiClient.delete(`/blogs/${encodeURIComponent(id)}`);
  return id;
}
