import { useState, useMemo } from 'react'
import { Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, ArcElement, Tooltip, Legend
} from 'chart.js'
import {
  getArtistData, getTopArtists, getTopTracks,
  msToMinutes, getSeason
} from '../../utils/dataHelpers'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

const CHART_OPTS = {
  responsive: true,
  plugins: { legend: { display: false } },
  scales: {
    x: { ticks: { color: '#7b7d8d' }, grid: { color: '#2a2d3e' } },
    y: { ticks: { color: '#7b7d8d' }, grid: { color: '#2a2d3e' } }
  }
}

export default function ArtistStats({ data }) {
  const [query,       setQuery]       = useState('')
  const [selected,    setSelected]    = useState(null)
  const [showSuggest, setShowSuggest] = useState(false)

  const allArtists = useMemo(
    () => [...new Set(data.map(d => d.master_metadata_album_artist_name).filter(Boolean))].sort(),
    [data]
  )

  const suggestions = query.length > 1
    ? allArtists.filter(a => a.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
    : []

  const artistData = useMemo(
    () => selected ? getArtistData(data, selected) : [],
    [data, selected]
  )

  const totalPlays   = artistData.length
  const totalMs      = artistData.reduce((s, d) => s + d.ms_played, 0)
  const totalMins    = msToMinutes(totalMs)
  const uniqueTracks = new Set(artistData.map(d => d.master_metadata_track_name)).size
  const totalAllMs   = data.reduce((s, d) => s + d.ms_played, 0)
  const pct          = totalAllMs ? ((totalMs / totalAllMs) * 100).toFixed(1) : 0

  const allTop100    = getTopArtists(data, 100)
  const rankInTop100 = allTop100.findIndex(a => a.name === selected) + 1

  const top20Tracks  = useMemo(() => getTopTracks(artistData, 20), [artistData])

  const seasonData = useMemo(() => {
    const s = { Winter: 0, Spring: 0, Summer: 0, Autumn: 0 }
    artistData.forEach(d => { s[getSeason(d.ts)] += msToMinutes(d.ms_played) })
    return s
  }, [artistData])

  return (
    <div>
      <h2 className="section-title">Artist Statistics</h2>

      <div className="artist-search" style={{ maxWidth: 400, marginBottom: '2rem', position: 'relative' }}>
        <input
          placeholder="Search for an artist..."
          value={query}
          onChange={e => { setQuery(e.target.value); setShowSuggest(true) }}
          onFocus={() => setShowSuggest(true)}
          onBlur={() => setTimeout(() => setShowSuggest(false), 150)}
        />
        {showSuggest && suggestions.length > 0 && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            background: '#1a1d27', border: '1px solid var(--border)',
            borderRadius: 10, zIndex: 50, overflow: 'hidden', marginTop: 4
          }}>
            {suggestions.map(a => (
              <div
                key={a}
                style={{
                  padding: '10px 14px', cursor: 'pointer',
                  fontSize: '0.9rem', color: '#e8e8f0',
                  borderBottom: '1px solid var(--border)'
                }}
                onMouseDown={() => { setSelected(a); setQuery(a); setShowSuggest(false) }}
                onMouseEnter={e => e.target.style.background = '#6c63ff22'}
                onMouseLeave={e => e.target.style.background = 'transparent'}
              >
                {a}
              </div>
            ))}
          </div>
        )}
      </div>

      {!selected && (
        <div style={{
          textAlign: 'center', padding: '4rem',
          color: '#7b7d8d', background: '#1a1d27',
          borderRadius: 16, border: '1px solid var(--border)'
        }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🎤</div>
          <p>Search for an artist to see their statistics</p>
        </div>
      )}

      {selected && (
        <>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 16,
            marginBottom: '2rem', padding: '1.25rem',
            background: '#1a1d27', borderRadius: 16,
            border: '1px solid var(--border)'
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 14,
              background: 'linear-gradient(135deg,#6c63ff,#00d4aa)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24
            }}>🎤</div>
            <div>
              <h3 style={{ color: '#e8e8f0', margin: 0, fontWeight: 700 }}>{selected}</h3>
              {rankInTop100 > 0 && (
                <span style={{
                  fontSize: '0.8rem', padding: '3px 10px',
                  background: '#6c63ff33', color: '#6c63ff',
                  borderRadius: 20, marginTop: 4, display: 'inline-block'
                }}>
                  #{rankInTop100} in All-Time Top 100
                </span>
              )}
            </div>
          </div>

          <div className="row g-3 mb-4">
            {[
              { label: 'Total Plays',     value: totalPlays.toLocaleString(),  color: '#6c63ff', icon: '▶️'  },
              { label: 'Unique Tracks',   value: uniqueTracks.toLocaleString(), color: '#00d4aa', icon: '🎵'  },
              { label: 'Minutes Played',  value: totalMins.toLocaleString(),   color: '#ff6b6b', icon: '⏱️'  },
              { label: '% of Total Time', value: `${pct}%`,                    color: '#ffd93d', icon: '📊'  },
            ].map(c => (
              <div key={c.label} className="col-6 col-md-3">
                <div className="stat-card">
                  <div className="icon" style={{ background: c.color + '22' }}>
                    <span>{c.icon}</span>
                  </div>
                  <div className="value" style={{ color: c.color }}>{c.value}</div>
                  <div className="label">{c.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-3">
            <div className="col-12 col-lg-8">
              <div className="chart-card" style={{ marginBottom: '1.5rem' }}>
                <h5>Top 20 Tracks by Minutes</h5>
                <Bar
                  data={{
                    labels: top20Tracks.map(t => t.track),
                    datasets: [{
                      label: 'Minutes',
                      data: top20Tracks.map(t => msToMinutes(t.ms)),
                      backgroundColor: '#6c63ffaa',
                      borderColor: '#6c63ff',
                      borderWidth: 1,
                      borderRadius: 4,
                    }]
                  }}
                  options={CHART_OPTS}
                />
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="chart-card">
                <h5>Listening by Season</h5>
                <Doughnut
                  data={{
                    labels: Object.keys(seasonData),
                    datasets: [{
                      data: Object.values(seasonData),
                      backgroundColor: ['#6c63ff', '#00d4aa', '#ff6b6b', '#ffd93d'],
                      borderWidth: 0,
                    }]
                  }}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: { labels: { color: '#7b7d8d' }, position: 'bottom' }
                    }
                  }}
                />
              </div>
            </div>

            <div className="col-12">
              <div className="rank-table" style={{ overflowY: 'auto', maxHeight: '500px' }}>
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Track</th>
                      <th>Minutes</th>
                      <th>Plays</th>
                    </tr>
                  </thead>
                  <tbody>
                    {top20Tracks.map((t, i) => (
                      <tr key={`${t.track}-${i}`}>
                        <td>
                          <div className="rank-num" style={{
                            background: i < 3
                              ? ['#ffd93d','#c0c0c0','#cd7f32'][i]
                              : '#2a2d3e',
                            color: i < 3 ? '#0f1117' : '#7b7d8d'
                          }}>
                            {i + 1}
                          </div>
                        </td>
                        <td style={{ fontWeight: 500 }}>{t.track}</td>
                        <td style={{ color: '#00d4aa' }}>{msToMinutes(t.ms).toLocaleString()}</td>
                        <td style={{ color: '#7b7d8d' }}>{t.plays.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}