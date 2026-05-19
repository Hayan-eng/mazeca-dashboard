export function msToMinutes(ms) {
  return Math.round(ms / 60000)
}

export function msToHours(ms) {
  return (ms / 3600000).toFixed(1)
}

export function getSeason(dateStr) {
  const month = new Date(dateStr).getMonth() + 1
  if ([12, 1, 2].includes(month)) return 'Winter'
  if ([3,  4, 5].includes(month)) return 'Spring'
  if ([6,  7, 8].includes(month)) return 'Summer'
  return 'Autumn'
}

export function getHour(dateStr) {
  return new Date(dateStr).getHours()
}

export function filterByPeriod(data, period) {
  if (period === 'all') return data

  const latest = new Date(Math.max(...data.map(d => new Date(d.ts))))
  const from   = new Date(latest)

  if (period === '4w')      from.setDate(latest.getDate() - 28)
  else if (period === '6m') from.setMonth(latest.getMonth() - 6)
  else if (period === '1y') from.setFullYear(latest.getFullYear() - 1)

  return data.filter(d => new Date(d.ts) >= from)
}

export function getTopArtists(data, limit = 100) {
  const map = {}
  data.forEach(d => {
    const artist = d.master_metadata_album_artist_name
    if (!artist) return
    if (!map[artist]) map[artist] = { plays: 0, ms: 0 }
    map[artist].plays += 1
    map[artist].ms    += d.ms_played
  })
  return Object.entries(map)
    .map(([name, v]) => ({ name, ...v }))
    .sort((a, b) => b.plays - a.plays)
    .slice(0, limit)
}

export function getTopTracks(data, limit = 100) {
  const map = {}
  data.forEach(d => {
    const track = d.master_metadata_track_name
    if (!track) return
    const key = `${track}||${d.master_metadata_album_artist_name}`
    if (!map[key]) map[key] = { track, artist: d.master_metadata_album_artist_name, ms: 0, plays: 0 }
    map[key].ms    += d.ms_played
    map[key].plays += 1
  })
  return Object.entries(map)
    .map(([, v]) => v)
    .sort((a, b) => b.ms - a.ms)
    .slice(0, limit)
}

export function getArtistData(data, artistName) {
  return data.filter(d => d.master_metadata_album_artist_name === artistName)
}