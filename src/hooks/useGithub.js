import { useState, useEffect } from 'react'

const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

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

export function useGithub(username) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!username) {
      setData(null)
      return
    }

    const cacheKey = `gh_${username}`
    const cached = getCached(cacheKey)
    if (cached) {
      setData(cached)
      return
    }

    setLoading(true)
    setError(null)

    Promise.all([
      fetch(`https://api.github.com/users/${username}`).then(r => {
        if (!r.ok) throw new Error(r.status === 404 ? 'User not found' : 'GitHub API error')
        return r.json()
      }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`).then(r => {
        if (!r.ok) return []
        return r.json()
      }),
    ])
      .then(([user, repos]) => {
        const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
        const languages = {}
        repos.forEach(r => {
          if (r.language) languages[r.language] = (languages[r.language] || 0) + 1
        })
        const topLanguages = Object.entries(languages)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([lang, count]) => ({ lang, count }))

        const result = {
          login: user.login,
          name: user.name,
          avatar_url: user.avatar_url,
          bio: user.bio,
          public_repos: user.public_repos,
          followers: user.followers,
          following: user.following,
          total_stars: totalStars,
          top_languages: topLanguages,
          html_url: user.html_url,
          created_at: user.created_at,
        }

        setCache(cacheKey, result)
        setData(result)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [username])

  return { data, loading, error }
}
