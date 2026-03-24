import React from "react";
import { FaShopify } from "react-icons/fa";

import { IoSearchSharp } from "react-icons/io5";

import { FiShoppingCart } from "react-icons/fi";

import { Link } from "react-router-dom";

import "./Nav.css"

function Nav() {
  return(
    <div className ='nav'>
      <div className="top-nav">

   <Link to="/"><div className="logo"></Link>     

          <span>V-Shop</span>
          <FaShopify />
        </div>
           <form className='search-box'>
            <input type="text" placeholder="Serach Items.."/>
            <button><IoSearchSharp /></button>
           </form>

           <div className="cart-box">
            <FiShoppingCart />
            <span>0</span>
           </div>
        </div>
 
       <div className="bottom-nav">

    <link  to="/"> <li>Home</li></link> 
    <link  to="/shop"> <li>Shop</li></link>   
     <link  to="/cart"> <li>Cart</li></link>    
     <link  to="/contact"> <li>Contact</li></link> 
      

    </div>
    </div>
  )
}

export default Nav