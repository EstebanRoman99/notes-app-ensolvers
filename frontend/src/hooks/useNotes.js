import { useState, useEffect, useCallback } from 'react'
import {
  getNotes,
  createNote,
  updateNote,
  toggleArchive,
  deleteNote,
} from '../services/api'

/**
 * Custom hook that owns all note-related state.
 *
 * Components just call useNotes() and get back data + actions.
 * This keeps the UI components focused on rendering, not data fetching.
 *
 * @param {boolean} archived - whether to load the archived list
 * @param {string|null} tagFilter - optional tag name to filter by
 */
export function useNotes(archived = false, tagFilter = null) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // useCallback so the function reference is stable and won't cause infinite re-renders
  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const { data } = await getNotes(archived, tagFilter)
      setNotes(data)
    } catch (err) {
      setError('Failed to load notes. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }, [archived, tagFilter])

  // Re-fetch whenever the archived flag or tagFilter changes
  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  const handleCreate = async (noteData) => {
    const { data } = await createNote(noteData)
    // Optimistic: add to local list immediately instead of re-fetching
    setNotes((prev) => [data, ...prev])
    return data
  }

  const handleUpdate = async (id, noteData) => {
    const { data } = await updateNote(id, noteData)
    setNotes((prev) => prev.map((n) => (n.id === id ? data : n)))
    return data
  }

  const handleToggleArchive = async (id) => {
    const { data } = await toggleArchive(id)
    // Remove from current list since it moved to the other tab
    setNotes((prev) => prev.filter((n) => n.id !== id))
    return data
  }

  const handleDelete = async (id) => {
    await deleteNote(id)
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  return {
    notes,
    loading,
    error,
    refetch: fetchNotes,
    onCreate: handleCreate,
    onUpdate: handleUpdate,
    onToggleArchive: handleToggleArchive,
    onDelete: handleDelete,
  }
}
