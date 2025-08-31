import React from 'react'
import "./Contactus.css"
import { TbFileLike } from "react-icons/tb";
function Contactus() {
  return (
    <div id='contact'>
      <form action="https://formspree.io/f/mgvlyrrk" method='POST'>
                  <span id='contacttitle'>Contact Page</span>
                  <div className="list">
                  <label htmlFor="name">UserName</label>
                  <input name='username' type="text" id='name' required />
                  </div> 
      
                    <div className="list">
                  <label htmlFor="">Email</label>
                  <input name='mail' type="text" id='email' required />
                  </div> 
                   <div className="list">
                  <label htmlFor="mess">Massage</label>
                  <textarea name="message" id="mess"></textarea> 
                  </div> 
                  <button id='contactbtn'>Submit <TbFileLike /></button>
              </form>
    </div>
  )
}

export default Contactus
