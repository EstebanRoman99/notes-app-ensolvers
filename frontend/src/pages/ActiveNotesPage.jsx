import { useState } from 'react'
import { useNotes } from '../hooks/useNotes'
import NoteList from '../components/notes/NoteList'
import NoteModal from '../components/notes/NoteModal'

/**
 * Active notes page.
 *
 * @param {string|null} activeTag   - tag filter from App state
 * @param {function}    onNoteSaved - called after create/update so App refreshes the tag list
 */
export default function ActiveNotesPage({ activeTag, onNoteSaved }) {
  const { notes, loading, error, onCreate, onUpdate, onToggleArchive, onDelete } = useNotes(false, activeTag)
  const [modal, setModal] = useState(null) // null | 'create' | <note object>

  const handleSave = async (data) => {
    if (modal === 'create') {
      await onCreate(data)
    } else {
      await onUpdate(modal.id, data)
    }
    // Refresh the sidebar tag list — a new tag may have been added
    onNoteSaved()
  }

  return (
    <div className="flex flex-col gap-6 p-6 flex-1 min-h-0">

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Active notes</h2>
          {activeTag && (
            <p className="text-xs text-muted mt-0.5">
              Filtered by <span className="text-primary font-medium">#{activeTag}</span>
            </p>
          )}
        </div>
        <button onClick={() => setModal('create')} className="btn-primary">
          + New note
        </button>
      </div>

      <NoteList
        notes={notes}
        loading={loading}
        error={error}
        onEdit={(note) => setModal(note)}
        onToggleArchive={onToggleArchive}
        onDelete={onDelete}
        emptyMessage={
          activeTag
            ? `No active notes tagged "${activeTag}".`
            : 'No notes yet. Create your first one!'
        }
      />

      {modal && (
        <NoteModal
          note={modal === 'create' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
