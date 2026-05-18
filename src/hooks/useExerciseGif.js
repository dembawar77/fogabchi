import { useState, useEffect } from 'react'

const CACHE_PREFIX = 'fogabchi_gif_'
const BASE_URL = 'https://exercisedb.dev/api/v1/exercises/name'

export function useExerciseGif(exercise) {
  const [gifUrl, setGifUrl] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!exercise) return
    const cacheKey = `${CACHE_PREFIX}${exercise.id}`

    // Check localStorage cache first
    const cached = localStorage.getItem(cacheKey)
    if (cached) {
      setGifUrl(cached)
      setLoading(false)
      return
    }

    // Fetch from ExerciseDB
    const query = encodeURIComponent(exercise.gifSearch || exercise.nameEn)
    fetch(`${BASE_URL}/${query}?limit=1`)
      .then((r) => {
        if (!r.ok) throw new Error('API error')
        return r.json()
      })
      .then((data) => {
        const url = data?.[0]?.gifUrl || data?.[0]?.imageUrl || null
        if (url) {
          setGifUrl(url)
          localStorage.setItem(cacheKey, url)
        } else {
          setError(true)
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [exercise?.id])

  return { gifUrl, loading, error }
}
