```jsx
import React from 'react'
import './index.css'
import Navbar from './Components/Navbar.jsx'
import Footer from './Pages/Footer.jsx'
import { Routes, Route } from 'react-router-dom'

import Home from './Pages/Home.jsx'
import OurServices from './Pages/OurServices.jsx'
import OurWork from './Pages/OurWork.jsx'
import OurTeam from './Pages/OurTeam.jsx'
import Contact from './Pages/Contact.jsx'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ourwork" element={<OurWork />} />
        <Route path="/ourservices" element={<OurServices />} />
        <Route path="/ourteam" element={<OurTeam />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
