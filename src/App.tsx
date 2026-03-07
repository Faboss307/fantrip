import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import WeekendDetailPage from './pages/WeekendDetailPage'
import FanMapPage from './pages/FanMapPage'
import ProfilePage from './pages/ProfilePage'
import FavoriteTeamPage from './pages/FavoriteTeamPage'

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/weekend/:id" element={<WeekendDetailPage />} />
        <Route path="/map" element={<FanMapPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/team" element={<FavoriteTeamPage />} />
      </Routes>
    </div>
  )
}

export default App
