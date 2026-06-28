import { useState } from 'react'

/**
 * Displays a single note in the list.
 * Shows title, content preview, tags, and action buttons.
 *
 * @param {object} note - the note object from the API
 * @param {function} onEdit - opens the edit modal
 * @param {function} onToggleArchive - archives or unarchives
 * @param {function} onDelete - deletes the note
 */
export default function NoteCard({ note, onEdit, onToggleArchive, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  // Format the date in a readable way: "Jun 27, 2026"
  const formattedDate = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(note.id)
    } else {
      // First click shows a confirmation state — prevents accidental deletes
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  return (
    <div className="note-card flex flex-col gap-3">

      {/* Title + date */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-slate-800 leading-snug line-clamp-2">
          {note.title}
        </h3>
        <span className="text-xs text-muted shrink-0 mt-0.5">{formattedDate}</span>
      </div>

      {/* Content preview — limited to 3 lines */}
      {note.content && (
        <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
          {note.content}
        </p>
      )}

      {/* Tag pills */}
      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {[...note.tags].sort().map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full text-xs bg-slate-100 text-slate-500 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center gap-1 pt-1 border-t border-border">

        <button onClick={() => onEdit(note)} className="btn-ghost text-xs">
          Edit
        </button>

        <button
          onClick={() => onToggleArchive(note.id)}
          className="btn-ghost text-xs"
          title={note.archived ? 'Move to active' : 'Archive'}
        >
          {note.archived ? '↩ Unarchive' : '↓ Archive'}
        </button>

        {/* Two-click delete to avoid accidents */}
        <button
          onClick={handleDelete}
          className={`ml-auto text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
            confirmDelete
              ? 'bg-red-50 text-danger'
              : 'text-muted hover:bg-slate-100 hover:text-slate-700'
          }`}
        >
          {confirmDelete ? 'Tap again to confirm' : 'Delete'}
        </button>
      </div>
    </div>
  )
}
