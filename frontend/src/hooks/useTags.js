import { useState, useEffect, useCallback } from 'react'
import { getTags } from '../services/api'

/**
 * Loads tags only when the user is authenticated.
 * The enabled flag prevents fetching before login — avoids a 401 on page load.
 */
export function useTags(enabled = true) {
  const [tags, setTags] = useState([])

  const fetchTags = useCallback(() => {
    if (!enabled) return
    getTags()
      .then(({ data }) => setTags(data))
      .catch(() => console.warn('Could not load tags'))
  }, [enabled])

  useEffect(() => {
    fetchTags()
  }, [fetchTags])

  // Reset tag list on logout so sidebar is clean next login
  useEffect(() => {
    if (!enabled) setTags([])
  }, [enabled])

  return { tags, refetchTags: fetchTags }
}
