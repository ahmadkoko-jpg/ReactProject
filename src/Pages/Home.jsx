import React from 'react'
import "./Home.css"
import assets, { company_logos } from '../assets/assets'
import TrustedBadge from '../Components/Trustbadge'
import Hero from '../Components/Hero'
import Companies from '../Components/Companies'
import OurServices from './OurServices'
import OurWork from './OurWork'
import OurTeam from './OurTeam'
import Contact from './Contact'
import Footer from './Footer'


function Home() {
  return (
    <>
    <div className='Main'>
      <TrustedBadge />
      <Hero />
      <Companies />
    </div>
    <OurServices/>
    <OurWork />
    <OurTeam/>
    <Contact />
    <Footer/>
    </>
    
  )
}

export default Home
