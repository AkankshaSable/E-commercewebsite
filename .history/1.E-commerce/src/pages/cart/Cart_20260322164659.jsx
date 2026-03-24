import React from "react";
import "./Cart.css"
import CartCard from "../../components/CartCard/CartCard";
import { useSelector } from "react-redux";
function Cart(){
   let items=useSelector(state=>state)
  return(
    <div  className="cart">
      {items.cart.length<=0?<div className='empty-cart'></dib>:<CartCard/>}
      <CartCard/>
    </div>
  )
}
export default Cart