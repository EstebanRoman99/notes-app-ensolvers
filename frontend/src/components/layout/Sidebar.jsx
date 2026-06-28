import { NavLink } from 'react-router-dom'

const NoteIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
)
const ArchiveIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
  </svg>
)
const TagIcon = () => (
  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
  </svg>
)

const navLinkClass = ({ isActive }) =>
  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
    isActive ? 'bg-blue-50 text-primary' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
  }`

export default function Sidebar({ tags, activeTag, onTagSelect, onLogout }) {
  return (
    <aside className="w-56 shrink-0 border-r border-border bg-card flex flex-col h-screen sticky top-0">

      <div className="px-5 py-5 border-b border-border">
        <h1 className="text-base font-semibold text-slate-800 tracking-tight">Notes APP</h1>
        <p className="text-xs text-muted mt-0.5">Challenge</p>
      </div>

      <nav className="px-3 py-4 flex flex-col gap-1">
        <NavLink to="/" end className={navLinkClass}><NoteIcon />Active notes</NavLink>
        <NavLink to="/archive" className={navLinkClass}><ArchiveIcon />Archived</NavLink>
      </nav>

      {tags.length > 0 && (
        <div className="px-3 py-3 border-t border-border flex flex-col gap-1">
          <p className="text-xs font-medium text-muted uppercase tracking-wider px-1 mb-1">
            Filter by tag
          </p>
          <button
            onClick={() => onTagSelect(null)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-left transition-colors ${
              activeTag === null ? 'bg-blue-50 text-primary font-medium' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
            }`}
          >
            All tags
          </button>
          {tags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => onTagSelect(tag.name)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-left transition-colors ${
                activeTag === tag.name ? 'bg-blue-50 text-primary font-medium' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <TagIcon />{tag.name}
            </button>
          ))}
        </div>
      )}

      {/* Logout pinned to the bottom */}
      <div className="mt-auto px-3 py-4 border-t border-border">
        <button onClick={onLogout} className="btn-ghost w-full justify-start text-xs">
          Sign out
        </button>
      </div>
    </aside>
  )
}
