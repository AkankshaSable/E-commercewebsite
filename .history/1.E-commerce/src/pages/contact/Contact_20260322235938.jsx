import React from "react";
 import "./Contact.css"
function Contact(){
  return(
    <div  className="contact">  
    <form action="https://formspree.io/f/xzzzbvnl" method="post">
      <input type="text" placeholder="Enter Your Namr..." name="username"
      required/>
      <input type="email" placeholder="Email" name="email"   required/>
      <textarea  name="Message" placeholder="Message"></textarea>
      <button>Submit</button>

    </form>
         


    </div>
  )
}
export default Contact