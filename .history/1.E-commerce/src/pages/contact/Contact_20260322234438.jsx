import React from "react";
 import "./Contact.css"
function Contact(){
  return(
    <div  className="contact">  
    <form action="">
      <input type="text" placeholder="Enter Your Namr..." name="username"/>
      <input type="email" placeholder="Email" name="email"/>
      <textarea  name="Message" placeholder="Message"></textarea>
      <button>Sub</button>

    </form>
         


    </div>
  )
}
export default Contact