import { useState, useEffect } from 'react'

/**
 * Modal for creating and editing notes.
 * Reused for both actions — the difference is whether we pass an existing note or not.
 *
 * @param {object|null} note - if editing, the existing note; null for new notes
 * @param {function} onSave - called with { title, content, tags } on submit
 * @param {function} onClose - called when the modal should close
 */
export default function NoteModal({ note, onSave, onClose }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState([])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // If editing, pre-fill fields with the existing note's data
  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content || '')
      setTags(note.tags || [])
    }
  }, [note])

  // Add a tag when the user presses Enter or comma in the tag input
  const handleTagKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const trimmed = tagInput.trim().toLowerCase()
      if (trimmed && !tags.includes(trimmed)) {
        setTags((prev) => [...prev, trimmed])
      }
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove))
  }

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError('Title is required')
      return
    }
    try {
      setSaving(true)
      setError('')
      await onSave({ title: title.trim(), content, tags })
      onClose()
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Try again.')
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 flex flex-col gap-4">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-800">
            {note ? 'Edit note' : 'New note'}
          </h2>
          <button onClick={onClose} className="btn-ghost !px-2 !py-1 text-lg leading-none">
            ✕
          </button>
        </div>

        {/* Title */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted">Title *</label>
          <input
            className="input"
            placeholder="Give your note a title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        </div>

        {/* Content */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted">Content</label>
          <textarea
            className="input resize-none"
            placeholder="Write something..."
            rows={5}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        {/* Tags — Phase 2 */}
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted">Tags (press Enter to add)</label>
          <input
            className="input"
            placeholder="e.g. work, personal, ideas"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
          />
          {/* Tag pills */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs bg-blue-50 text-primary font-medium"
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="text-blue-300 hover:text-primary leading-none"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <p className="text-xs text-danger bg-red-50 px-3 py-2 rounded-lg">{error}</p>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-1">
          <button onClick={onClose} className="btn-ghost">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving} className="btn-primary">
            {saving ? 'Saving…' : note ? 'Save changes' : 'Create note'}
          </button>
        </div>
      </div>
    </div>
  )
}
