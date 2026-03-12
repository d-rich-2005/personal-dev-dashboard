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

const WMO_CODES = {
  0: { label: 'Clear sky', icon: '☀️' },
  1: { label: 'Mainly clear', icon: '🌤️' },
  2: { label: 'Partly cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Foggy', icon: '🌫️' },
  48: { label: 'Icy fog', icon: '🌫️' },
  51: { label: 'Light drizzle', icon: '🌦️' },
  53: { label: 'Drizzle', icon: '🌦️' },
  55: { label: 'Dense drizzle', icon: '🌧️' },
  61: { label: 'Slight rain', icon: '🌧️' },
  63: { label: 'Rain', icon: '🌧️' },
  65: { label: 'Heavy rain', icon: '🌧️' },
  71: { label: 'Slight snow', icon: '🌨️' },
  73: { label: 'Snow', icon: '❄️' },
  75: { label: 'Heavy snow', icon: '❄️' },
  80: { label: 'Rain showers', icon: '🌦️' },
  81: { label: 'Rain showers', icon: '🌧️' },
  82: { label: 'Heavy showers', icon: '⛈️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
  96: { label: 'Thunderstorm', icon: '⛈️' },
  99: { label: 'Thunderstorm', icon: '⛈️' },
}

export function useWeather(city) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!city) {
      setData(null)
      return
    }

    const cacheKey = `wx_${city.toLowerCase().replace(/\s+/g, '_')}`
    const cached = getCached(cacheKey)
    if (cached) {
      setData(cached)
      return
    }

    setLoading(true)
    setError(null)

    // Use Open-Meteo geocoding + weather (free, no key needed)
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
      .then(r => r.json())
      .then(geo => {
        if (!geo.results || geo.results.length === 0) {
          throw new Error(`City "${city}" not found`)
        }
        const { latitude, longitude, name, country_code, timezone } = geo.results[0]
        return fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weathercode&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=${timezone}`
        )
          .then(r => r.json())
          .then(wx => ({ wx, name, country_code }))
      })
      .then(({ wx, name, country_code }) => {
        const cur = wx.current
        const code = cur.weathercode
        const info = WMO_CODES[code] || { label: 'Unknown', icon: '🌡️' }

        const result = {
          city: name,
          country: country_code?.toUpperCase(),
          temp: Math.round(cur.temperature_2m),
          feels_like: Math.round(cur.apparent_temperature),
          humidity: cur.relative_humidity_2m,
          wind: Math.round(cur.wind_speed_10m),
          condition: info.label,
          icon: info.icon,
        }

        setCache(cacheKey, result)
        setData(result)
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [city])

  return { data, loading, error }
}
