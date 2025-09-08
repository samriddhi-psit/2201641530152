import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Shortener from './routes/Shortener.jsx'
import Stats from './routes/Stats.jsx'
import Redirect from './routes/Redirect.jsx'
import NotFound from './routes/NotFound.jsx'
import { LoggerProvider } from './context/LoggerContext.jsx'

export default function App() {
  return (
    <LoggerProvider>
      <nav className="navbar">
        <div className="nav-inner container">
          <div className="brand">Affordmed URL Shortener</div>
          <div className="nav-links">
            <NavLink to="/" end>Shorten</NavLink>
            <NavLink to="/stats">Stats</NavLink>
          </div>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Shortener />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/:code" element={<Redirect />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </div>
    </LoggerProvider>
  )
}
