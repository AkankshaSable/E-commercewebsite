import React from "react";
import "./Cart.css"
import CartCard from "../../components/CartCard/CartCard";
import { useSelector } from "react-redux";
function Cart(){
   let items=useSelector(state=>state)
  return(
    <div  className="cart">
      {items.cart.leng}
      <CartCard/>
    </div>
  )
}
export default Cart