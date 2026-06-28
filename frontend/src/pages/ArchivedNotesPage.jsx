import { useState } from 'react'
import { useNotes } from '../hooks/useNotes'
import NoteList from '../components/notes/NoteList'
import NoteModal from '../components/notes/NoteModal'

/**
 * Archived notes page.
 *
 * @param {string|null} activeTag   - tag filter from App state
 * @param {function}    onNoteSaved - called after update so App refreshes the tag list
 */
export default function ArchivedNotesPage({ activeTag, onNoteSaved }) {
  const { notes, loading, error, onUpdate, onToggleArchive, onDelete } = useNotes(true, activeTag)
  const [editingNote, setEditingNote] = useState(null)

  const handleSave = async (data) => {
    await onUpdate(editingNote.id, data)
    onNoteSaved()
  }

  return (
    <div className="flex flex-col gap-6 p-6 flex-1 min-h-0">

      <div>
        <h2 className="text-lg font-semibold text-slate-800">Archived notes</h2>
        <p className="text-xs text-muted mt-0.5">
          Unarchive a note to move it back to your active list.
        </p>
      </div>

      <NoteList
        notes={notes}
        loading={loading}
        error={error}
        onEdit={(note) => setEditingNote(note)}
        onToggleArchive={onToggleArchive}
        onDelete={onDelete}
        emptyMessage="No archived notes."
      />

      {editingNote && (
        <NoteModal
          note={editingNote}
          onSave={handleSave}
          onClose={() => setEditingNote(null)}
        />
      )}
    </div>
  )
}
