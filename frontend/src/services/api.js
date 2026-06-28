import axios from 'axios'

/**
 * Single Axios instance for the whole app.
 *
 * baseURL reads from the Vite env variable injected at build time.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// ─── Notes ────────────────────────────────────────────────────────────────────

/**
 * Fetch notes. Pass archived=true for the archive list.
 * Pass a tag name to filter — both params are optional.
 */
export const getNotes = (archived = false, tag = null) => {
  const params = { archived }
  if (tag) params.tag = tag
  return api.get('/notes', { params })
}

export const getNoteById = (id) => api.get(`/notes/${id}`)

export const createNote = (data) => api.post('/notes', data)

export const updateNote = (id, data) => api.put(`/notes/${id}`, data)

// PATCH toggles archived status — no body needed, the server handles the flip
export const toggleArchive = (id) => api.patch(`/notes/${id}/archive`)

export const deleteNote = (id) => api.delete(`/notes/${id}`)

// ─── Tags ─────────────────────────────────────────────────────────────────────

export const getTags = () => api.get('/tags')
