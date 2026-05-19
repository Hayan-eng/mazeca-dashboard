export default function Sidebar({ active, setActive, onLogout }) {
  const items = [
    { id: 'general',  icon: '📊', label: 'General Stats'   },
    { id: 'rankings', icon: '🏆', label: 'Rankings'        },
    { id: 'artist',   icon: '🎤', label: 'Artist Stats'    },
  ]

  return (
    <div className="sidebar">

      <div style={{ padding: '1.5rem 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg,#6c63ff,#00d4aa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18
          }}>🎵</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: '#e8e8f0' }}>Mazeca</div>
            <div style={{ fontSize: '0.75rem', color: '#7b7d8d' }}>Analytics</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, paddingTop: '1rem' }}>
        {items.map(item => (
          <div
            key={item.id}
            className={`sidebar-nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => setActive(item.id)}
          >
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{item.label}</span>
          </div>
        ))}
      </nav>

      <div style={{ padding: '1rem 12px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 12px', marginBottom: 8
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'var(--accent)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: '0.85rem'
          }}>H</div>
          <div>
            <div style={{ fontSize: '0.9rem', color: '#e8e8f0', fontWeight: 500 }}>hayan</div>
            <div style={{ fontSize: '0.75rem', color: '#7b7d8d' }}>Admin</div>
          </div>
        </div>
        <div
          className="sidebar-nav-item"
          onClick={onLogout}
          style={{ color: '#ff6b6b' }}
        >
          <span>🚪</span>
          <span style={{ fontSize: '0.9rem' }}>Logout</span>
        </div>
      </div>

    </div>
  )
}