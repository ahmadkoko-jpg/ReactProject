import React from 'react'
import './Footer.css'
import assets from '../assets/assets'

function Footer() {
  return (
    <div className='Footer'>
        <div className="contents">
     <img src={assets.logo_dark} />
     <p style={{color:"white"}}>From strategy to execution, we craft digital solutions that move your <br /> business forward.  to execution, we craft digital solutions that move your  buisness forward</p>
<div className="Like">
    <a href="#">Home</a>
    <a href="#">Service</a>
    <a href="#">Our Work</a>
    <a href="#">Contact US</a>
</div>
<hr />
<div className="sec">
    <h2 style={{color:"white"}}>Subscribe to Our NewsLetter</h2>
    <p style={{color:"white"}}>The latest news, articles, and resources, sent to your inbox weekly.</p>
    <input type="Enter Your Email" placeholder='Enter Your Email' />
    <button>Subscribe</button>
</div>
</div>
<p className='pas' style={{color : "white"}}>Made With Love by Zaheer in 2025 - All Right Reserved.</p>
    </div>
  )
}

export default Footer
