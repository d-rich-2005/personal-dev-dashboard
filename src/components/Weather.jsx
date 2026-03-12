import { Wind, Droplets, Thermometer } from 'lucide-react'
import { useWeather } from '../hooks/useWeather'

function Skeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="loading-skeleton h-16 rounded-lg" />
      <div className="grid grid-cols-3 gap-2">
        {[...Array(3)].map((_, i) => <div key={i} className="loading-skeleton h-14 rounded-lg" />)}
      </div>
    </div>
  )
}

export default function Weather({ city }) {
  const { data, loading, error } = useWeather(city)

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <span>🌍</span>
        Weather
      </div>

      {!city && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-text-muted text-sm text-center">Enter a city name in settings</p>
        </div>
      )}

      {city && loading && <Skeleton />}

      {city && error && (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-accent-red text-sm text-center">{error}</p>
        </div>
      )}

      {data && (
        <div className="flex flex-col gap-4 animate-fade-in flex-1">
          {/* Main temp */}
          <div className="flex items-center justify-between bg-bg-secondary rounded-xl p-4">
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-4xl font-semibold text-text-primary">
                  {data.temp}
                </span>
                <span className="text-text-secondary text-lg">°F</span>
              </div>
              <div className="text-text-secondary text-sm mt-0.5">{data.condition}</div>
              <div className="text-text-muted text-xs mt-0.5">
                {data.city}{data.country ? `, ${data.country}` : ''}
              </div>
            </div>
            <div className="text-5xl">{data.icon}</div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col items-center justify-center bg-bg-secondary rounded-lg p-3 gap-1">
              <Thermometer size={14} style={{ color: '#f0883e' }} />
              <div className="font-mono text-sm font-semibold text-text-primary">{data.feels_like}°</div>
              <div className="text-xs text-text-secondary text-center">Feels like</div>
            </div>
            <div className="flex flex-col items-center justify-center bg-bg-secondary rounded-lg p-3 gap-1">
              <Droplets size={14} style={{ color: '#58a6ff' }} />
              <div className="font-mono text-sm font-semibold text-text-primary">{data.humidity}%</div>
              <div className="text-xs text-text-secondary text-center">Humidity</div>
            </div>
            <div className="flex flex-col items-center justify-center bg-bg-secondary rounded-lg p-3 gap-1">
              <Wind size={14} style={{ color: '#39d353' }} />
              <div className="font-mono text-sm font-semibold text-text-primary">{data.wind}</div>
              <div className="text-xs text-text-secondary text-center">mph</div>
            </div>
          </div>

          <div className="text-xs text-text-muted text-center mt-auto">
            Powered by Open-Meteo · No API key needed
          </div>
        </div>
      )}
    </div>
  )
}
