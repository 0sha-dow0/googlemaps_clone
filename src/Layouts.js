import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import NearByPage from './components/NearByPage'
import RoutePage from './components/RoutePage'
import SearchPage from './components/SearchPage'

function Layouts() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<LandingPage />} />
        <Route exact path="/nearby" element={<NearByPage />} />
        <Route exact path="/route" element={<RoutePage />} />
        {/* <Route exact path="/point" element={<PointPage />} /> */}
        <Route exact path="/search" element={<SearchPage />} />
      </Routes>
    </Router>
  )
}

export default Layouts
