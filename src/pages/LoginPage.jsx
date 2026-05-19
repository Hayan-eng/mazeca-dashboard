import { useState } from 'react'

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')

  function handleLogin() {
    if (username === 'hayan' && password === 'hayan') {
      onLogin()
    } else {
      setError('Incorrect username or password')
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="text-center mb-4">
          <div style={{
            width: 64, height: 64, borderRadius: 16,
            background: 'linear-gradient(135deg,#6c63ff,#00d4aa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, margin: '0 auto 1rem'
          }}>🎵</div>
          <h3 style={{ color: '#e8e8f0', fontWeight: 700 }}>Mazeca</h3>
          <p style={{ color: '#7b7d8d', fontSize: '0.9rem' }}>
            Music Analytics Dashboard
          </p>
        </div>

        <div className="mb-3">
          <label style={{ color: '#7b7d8d', fontSize: '0.85rem', marginBottom: 6, display: 'block' }}>
            Username
          </label>
          <input
            placeholder="Enter username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <div className="mb-3">
          <label style={{ color: '#7b7d8d', fontSize: '0.85rem', marginBottom: 6, display: 'block' }}>
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        {error && (
          <p style={{ color: '#ff6b6b', fontSize: '0.85rem', marginBottom: 12 }}>
            {error}
          </p>
        )}

        <button className="btn-accent mt-2" onClick={handleLogin}>
          Sign In
        </button>

      </div>
    </div>
  )
}