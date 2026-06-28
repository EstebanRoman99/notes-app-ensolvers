import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import ActiveNotesPage from './pages/ActiveNotesPage'
import ArchivedNotesPage from './pages/ArchivedNotesPage'
import LoginPage from './pages/LoginPage'
import { useTags } from './hooks/useTags'
import { authService } from './services/auth'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTag, setActiveTag]   = useState(null)
  const { tags, refetchTags }       = useTags(isLoggedIn)

  const handleLogout = () => {
    authService.logout()
    setIsLoggedIn(false)
    setActiveTag(null)
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="flex min-h-screen bg-surface">
      <Sidebar
        tags={tags}
        activeTag={activeTag}
        onTagSelect={setActiveTag}
        onLogout={handleLogout}
      />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route path="/" element={<ActiveNotesPage activeTag={activeTag} onNoteSaved={refetchTags} />} />
          <Route path="/archive" element={<ArchivedNotesPage activeTag={activeTag} onNoteSaved={refetchTags} />} />
        </Routes>
      </main>
    </div>
  )
}
