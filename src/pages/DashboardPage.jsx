import { useState } from 'react'
import Sidebar      from '../components/Sidebar'
import GeneralStats from '../components/stats/GeneralStats'
import Rankings     from '../components/rankings/Rankings'
import ArtistStats  from '../components/artist/ArtistStats'
import data         from '../data/listeningHistory.json'

export default function DashboardPage({ onLogout }) {
  const [active, setActive] = useState('general')

  return (
    <div style={{ display: 'flex' }}>
      <Sidebar active={active} setActive={setActive} onLogout={onLogout} />

      <div className="main-content" style={{ flex: 1 }}>
        {active === 'general'  && <GeneralStats data={data} />}
        {active === 'rankings' && <Rankings     data={data} />}
        {active === 'artist'   && <ArtistStats  data={data} />}
      </div>
    </div>
  )
}