const PERIODS = [
  { id: '4w',  label: 'Last 4 Weeks'  },
  { id: '6m',  label: 'Last 6 Months' },
  { id: '1y',  label: 'Last Year'     },
  { id: 'all', label: 'All Time'      },
]

export default function TimeFilter({ active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.5rem' }}>
      {PERIODS.map(p => (
        <button
          key={p.id}
          className={`filter-btn ${active === p.id ? 'active' : ''}`}
          onClick={() => onChange(p.id)}
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}