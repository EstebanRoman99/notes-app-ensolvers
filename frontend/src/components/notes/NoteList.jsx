import NoteCard from './NoteCard'

/**
 * Renders the grid of note cards.
 * Handles loading, error, and empty states so the parent page stays clean.
 */
export default function NoteList({ notes, loading, error, onEdit, onToggleArchive, onDelete, emptyMessage }) {

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="note-card animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-3/4 mb-3" />
            <div className="h-3 bg-slate-100 rounded w-full mb-1.5" />
            <div className="h-3 bg-slate-100 rounded w-5/6" />
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-2">
        <p className="text-2xl">⚠️</p>
        <p className="text-sm font-medium text-slate-700">{error}</p>
        <p className="text-xs text-muted">Make sure the backend and database are running.</p>
      </div>
    )
  }

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-2">
        <p className="text-3xl">🗒️</p>
        <p className="text-sm font-medium text-slate-700">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onToggleArchive={onToggleArchive}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
