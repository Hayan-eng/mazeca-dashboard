import { useState } from 'react'
import LoginPage    from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false)

  return loggedIn
    ? <DashboardPage onLogout={() => setLoggedIn(false)} />
    : <LoginPage     onLogin={() => setLoggedIn(true)}  />
}