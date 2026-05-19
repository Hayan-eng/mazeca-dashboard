import { useState, useMemo } from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale,
  LinearScale, BarElement, Tooltip, Legend
} from 'chart.js'
import TimeFilter       from './TimeFilter'
import { filterByPeriod, getTopArtists, getTopTracks, msToMinutes } from '../../utils/dataHelpers'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const CHART_OPTS = {
  indexAxis: 'y',
  responsive: true,
  plugins: { legend: { display: false } },
  scales: {
    x: { ticks: { color: '#7b7d8d' }, grid: { color: '#2a2d3e' } },
    y: { ticks: { color: '#e8e8f0', font: { size: 11 } }, grid: { color: '#2a2d3e' } }
  }
}

function RankBadge({ rank }) {
  const colors = { 1: '#ffd93d', 2: '#c0c0c0', 3: '#cd7f32' }
  const bg     = colors[rank] || '#2a2d3e'
  const color  = colors[rank] ? '#0f1117' : '#7b7d8d'
  return (
    <div className="rank-num" style={{ background: bg, color }}>
      {rank}
    </div>
  )
}

export default function Rankings({ data }) {
  const [period, setPeriod] = useState('all')
  const [tab,    setTab]    = useState('artists')

  const filtered = useMemo(() => filterByPeriod(data, period), [data, period])
  const artists  = useMemo(() => getTopArtists(filtered, 100), [filtered])
  const tracks   = useMemo(() => getTopTracks(filtered, 100),  [filtered])

  const top10Artists = artists.slice(0, 10)
  const top10Tracks  = tracks.slice(0, 10)

  return (
    <div>
      <h2 className="section-title">Rankings</h2>

      <TimeFilter active={period} onChange={setPeriod} />

      <div style={{ display: 'flex', gap: 8, marginBottom: '1.5rem' }}>
        {['artists', 'tracks'].map(t => (
          <button
            key={t}
            className={`filter-btn ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t === 'artists' ? '🎤 Top 100 Artists' : '🎵 Top 100 Tracks'}
          </button>
        ))}
      </div>

      {tab === 'artists' && (
        <div className="row g-3">
          <div className="col-12 col-lg-5">
            <div className="chart-card" style={{ marginBottom: '1.5rem' }}>
              <h5>Top 10 Artists — Plays</h5>
              <Bar
                data={{
                  labels: top10Artists.map(a => a.name),
                  datasets: [{
                    label: 'Plays',
                    data: top10Artists.map(a => a.plays),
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

          <div className="col-12 col-lg-7">
            <div className="rank-table" style={{ overflowY: 'auto', maxHeight: '500px' }}>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Artist</th>
                    <th>Plays</th>
                    <th>Minutes</th>
                  </tr>
                </thead>
                <tbody>
                  {artists.map((a, i) => (
                    <tr key={a.name}>
                      <td><RankBadge rank={i + 1} /></td>
                      <td style={{ fontWeight: 500 }}>{a.name}</td>
                      <td style={{ color: '#6c63ff' }}>{a.plays.toLocaleString()}</td>
                      <td style={{ color: '#7b7d8d' }}>{msToMinutes(a.ms).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === 'tracks' && (
        <div className="row g-3">
          <div className="col-12 col-lg-5">
            <div className="chart-card" style={{ marginBottom: '1.5rem' }}>
              <h5>Top 10 Tracks — Minutes</h5>
              <Bar
                data={{
                  labels: top10Tracks.map(t => t.track),
                  datasets: [{
                    label: 'Minutes',
                    data: top10Tracks.map(t => msToMinutes(t.ms)),
                    backgroundColor: '#00d4aa99',
                    borderColor: '#00d4aa',
                    borderWidth: 1,
                    borderRadius: 4,
                  }]
                }}
                options={CHART_OPTS}
              />
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="rank-table" style={{ overflowY: 'auto', maxHeight: '500px' }} >
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Track</th>
                    <th>Artist</th>
                    <th>Minutes</th>
                    <th>Plays</th>
                  </tr>
                </thead>
                <tbody>
                  {tracks.map((t, i) => (
                    <tr key={`${t.track}-${i}`}>
                      <td><RankBadge rank={i + 1} /></td>
                      <td style={{ fontWeight: 500 }}>{t.track}</td>
                      <td style={{ color: '#7b7d8d', fontSize: '0.85rem' }}>{t.artist}</td>
                      <td style={{ color: '#00d4aa' }}>{msToMinutes(t.ms).toLocaleString()}</td>
                      <td style={{ color: '#7b7d8d' }}>{t.plays.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}