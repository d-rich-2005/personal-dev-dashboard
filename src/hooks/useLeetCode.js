import { useState, useEffect } from 'react'

const CACHE_TTL = 10 * 60 * 1000 // 10 minutes

function getCached(key) {
  try {
    const item = localStorage.getItem(key)
    if (!item) return null
    const { data, ts } = JSON.parse(item)
    if (Date.now() - ts > CACHE_TTL) return null
    return data
  } catch {
    return null
  }
}

function setCache(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify({ data, ts: Date.now() }))
  } catch {}
}

export function useLeetCode(username) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) {
      setData(null)
      return
    }

    const cacheKey = `lc_${username}`
    const cached = getCached(cacheKey)
    if (cached) {
      setData(cached)
      return
    }

    setLoading(true)
    setError(null)

    fetch(`https://leetcode-stats-api.herokuapp.com/${username}`)
      .then(r => {
        if (!r.ok) throw new Error('LeetCode API error')
        return r.json()
      })
      .then(json => {
        if (json.status === 'error') {
          throw new Error(json.message || 'User not found')
        }

        const result = {
          totalSolved: json.totalSolved || 0,
          totalQuestions: json.totalQuestions || 0,
          easySolved: json.easySolved || 0,
          totalEasy: json.totalEasy || 0,
          mediumSolved: json.mediumSolved || 0,
          totalMedium: json.totalMedium || 0,
          hardSolved: json.hardSolved || 0,
          totalHard: json.totalHard || 0,
          acceptanceRate: json.acceptanceRate || 0,
          ranking: json.ranking || 0,
          contributionPoints: json.contributionPoints || 0,
          reputation: json.reputation || 0,
        }

        setCache(cacheKey, result)
        setData(result)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [username])

  return { data, loading, error }
}
