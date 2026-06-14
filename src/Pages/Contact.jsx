import React from 'react'
import assets from '../assets/assets'
import "./Contact.css"


function Contact() {
    function btn(e){
        e.preventDefault();
        alert("Your Form is Submitted")
    }
  return (
    <div className='Contact'>
        <h2>Reach Out to Us</h2>
        <p>From strategy to execution, we craft digital solutions that move your <br /> business forward.</p>
        <form>

        <div className="input">
           <div className="one">
             <span>Your name</span>
            <div className="link">
                <img src={assets.person_icon} alt="" />
                <input type="text" placeholder='Your name' required />
            </div>
           </div>
            <div className="one">
             <span>Email Id</span>
            <div className="link">
                <img src={assets.email_icon} alt="" />
                <input type="email"  placeholder='Your Email' required  />
            </div>
           </div>
        </div>
        <div className="textarea">
            <h4>Message</h4>
            <textarea style={{position:"relative",left:"-20px"}} name="Textarea" placeholder='Write a Message' cols={60} className='TextArea'rows={7}></textarea>
           </div>
        <button className='Submit' onClick={btn}>Submit</button>
</form>
    </div>
    
  )
}

export default Contact
