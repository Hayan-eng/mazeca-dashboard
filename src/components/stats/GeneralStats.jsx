import { useMemo } from 'react'
import { Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, ArcElement, Tooltip, Legend
} from 'chart.js'
import { msToMinutes, msToHours, getSeason, getHour } from '../../utils/dataHelpers'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

const CHART_OPTS = {
  responsive: true,
  plugins: { legend: { labels: { color: '#7b7d8d' } } },
  scales: {
    x: { ticks: { color: '#7b7d8d' }, grid: { color: '#2a2d3e' } },
    y: { ticks: { color: '#7b7d8d' }, grid: { color: '#2a2d3e' } }
  }
}

export default function GeneralStats({ data }) {
  const tracks  = data.filter(d => d.master_metadata_track_name)
  const songs   = data

  const stats = useMemo(() => {
    const totalPlays   = songs.length
    const uniqueTracks = new Set(songs.map(d => d.master_metadata_track_name)).size
    const totalMs      = songs.reduce((s, d) => s + d.ms_played, 0)
    const totalMins    = msToMinutes(totalMs)
    const days         = new Set(songs.map(d => d.ts.slice(0, 10))).size
    const avgDaily     = days ? Math.round(totalMins / days) : 0
    return { totalPlays, uniqueTracks, totalMins, avgDaily }
  }, [songs])

  const hourlyData = useMemo(() => {
    const hours = Array(24).fill(0)
    songs.forEach(d => { hours[getHour(d.ts)] += 1 })
    return hours
  }, [songs])

  const seasonData = useMemo(() => {
    const seasons = { Winter: 0, Spring: 0, Summer: 0, Autumn: 0 }
    songs.forEach(d => { seasons[getSeason(d.ts)] += msToMinutes(d.ms_played) })
    return seasons
  }, [songs])

  const cards = [
    { label: 'Total Plays',        value: stats.totalPlays.toLocaleString(),  icon: '▶️',  bg: '#6c63ff22', color: '#6c63ff' },
    { label: 'Unique Songs',       value: stats.uniqueTracks.toLocaleString(), icon: '🎵',  bg: '#00d4aa22', color: '#00d4aa' },
    { label: 'Total Minutes',      value: stats.totalMins.toLocaleString(),    icon: '⏱️',  bg: '#ff6b6b22', color: '#ff6b6b' },
    { label: 'Avg Daily (min)',     value: stats.avgDaily.toLocaleString(),     icon: '📅',  bg: '#ffd93d22', color: '#ffd93d' },
  ]

  return (
    <div>
      <h2 className="section-title">General Statistics</h2>

      <div className="row g-3 mb-4">
        {cards.map(c => (
          <div key={c.label} className="col-6 col-md-3">
            <div className="stat-card">
              <div className="icon" style={{ background: c.bg }}>
                <span>{c.icon}</span>
              </div>
              <div className="value" style={{ color: c.color }}>{c.value}</div>
              <div className="label">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        <div className="col-12 col-md-8">
          <div className="chart-card">
            <h5>Listening by Hour of Day</h5>
            <Bar
              data={{
                labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
                datasets: [{
                  label: 'Plays',
                  data: hourlyData,
                  backgroundColor: '#6c63ff99',
                  borderColor: '#6c63ff',
                  borderWidth: 1,
                  borderRadius: 4,
                }]
              }}
              options={CHART_OPTS}
            />
          </div>
        </div>

        <div className="col-12 col-md-4">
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
      </div>
    </div>
  )
}