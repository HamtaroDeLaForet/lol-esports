import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Leagues from './pages/Leagues'
import Matches from './pages/Matches'
import Standings from './pages/Standings'
import Teams from './pages/Teams'
import LeagueDetail from './pages/LeagueDetail'


export default function App() {
  return (
      <BrowserRouter>
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <main style={{ flex: 1, padding: '24px' }}>
            <Routes>
              <Route path="/"           element={<Home />} />
              <Route path="/leagues"    element={<Leagues />} />
              <Route path="/matches"    element={<Matches />} />
              <Route path="/standings"  element={<Standings />} />
              <Route path="/teams"      element={<Teams />} />
                <Route path="/leagues/:id" element={<LeagueDetail />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
  )
}