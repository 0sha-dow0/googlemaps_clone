/* eslint-disable */
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import NearByPage from './components/NearByPage'
import RoutePage from './components/RoutePage'
import SearchPage from './components/SearchPage'
import PointPage from './components/PointPage'
import ExcelUpload from './components/ExcelUpload'
import ExcelUploadRouting from './components/ExcelUploadRouting'
import AllLocations from './components/AllLocations'
import TestComponent from './components/FlightPage'

import Testing from './components/Testing'
import FlightPage from './components/FlightPage'
import FlightTeamPOC2 from './components/FlightTeamPOC2'
import FlightTeamV2 from './components/FlightTeamV2'

function Layouts() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<LandingPage />} />
        <Route exact path="/nearby" element={<NearByPage />} />
        <Route exact path="/route" element={<RoutePage />} />
        {/* <Route exact path="/point" element={<PointPage />} /> */}
        <Route exact path="/search" element={<SearchPage />} />
        <Route exact path="/ExcelUpload" element={<ExcelUpload />} />
        <Route
          exact
          path="/ExcelUploadRouting"
          element={<ExcelUploadRouting />}
        />
        <Route exact path="/test" element={<FlightPage />} />
        {/* <Route exact path="/animatedtest" element={<MapWithAnimatedIcons />} /> */}
        <Route exact path="/flight" element={<FlightTeamPOC2 />} />
        <Route exact path="/testAa" element={<Testing />} />
        <Route exact path="/flightPoc2" element={<FlightTeamV2 />} />
      </Routes>
    </Router>
  )
}

export default Layouts
