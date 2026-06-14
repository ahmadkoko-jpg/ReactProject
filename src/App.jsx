import React, { lazy, Suspense } from 'react'
import './index.css'
import Navbar from './Components/Navbar.jsx'
import Footer from './Pages/Footer.jsx'
import { Routes, Route } from "react-router-dom"

// Lazy loading
const Home = lazy(() => import('./Pages/Home.jsx'))
const OurServices = lazy(() => import('./Pages/OurServices.jsx'))
const OurWork = lazy(() => import('./Pages/OurWork.jsx'))
const OurTeam = lazy(() => import('./Pages/OurTeam.jsx'))
const Contact = lazy(() => import('./Pages/Contact.jsx'))

function App() {
  return (
    <div>
      <Navbar />

      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          {/* Default Home */}
          <Route path="/" element={<Home />} />

          {/* Other Pages */}
          <Route path="/ourwork" element={<OurWork />} />
          <Route path="/ourservices" element={<OurServices />} />
          <Route path="/ourteam" element={<OurTeam />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>

    
    </div>
  )
}

export default App