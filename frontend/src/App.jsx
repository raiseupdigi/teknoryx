import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ServicePage from './pages/ServicePage'
import DetailedServicePage from './pages/DetailedServicePage'
import SolutionscapePage from './pages/SolutionscapePage'
import IndustrySubpage from './pages/IndustrySubpage'
import DataFoundryPage from './pages/DataFoundryPage'
import AIEngineeringPage from './pages/AIEngineeringPage'
import CaseSignalsPage from './pages/CaseSignalsPage'
import ConnectPage from './pages/ConnectPage'
import CareersPage from './pages/CareersPage'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ai-data-services" element={<DataFoundryPage />} />
        <Route path="/3d-lidar-annotation" element={<DetailedServicePage />} />
        <Route path="/synthetic-data" element={<DetailedServicePage />} />
        <Route path="/gan-simulation" element={<DetailedServicePage />} />
        <Route path="/model-training" element={<DetailedServicePage />} />
        <Route path="/industries-solutions" element={<SolutionscapePage />} />
        <Route path="/automotive" element={<IndustrySubpage />} />
        <Route path="/smart-cities" element={<IndustrySubpage />} />
        <Route path="/robotics" element={<IndustrySubpage />} />
        <Route path="/healthcare" element={<IndustrySubpage />} />
        <Route path="/our-stories" element={<CaseSignalsPage />} />
        <Route path="/career" element={<CareersPage />} />
        <Route path="/connect" element={<ConnectPage />} />
      </Routes>
    </Router>
  )
}

export default App
