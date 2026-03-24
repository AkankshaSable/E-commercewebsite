import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import image1 from "<div styleName={} />
<div styleName={} />assets/image1.jpg"
import "./CartCard.css"
import CartCard from '../components/CartCard/CartCard'
function CartCar(){
  return(
    <div className='Cartcard'>
      <div className='left-card'>
        <img src="image1" alt=""/>
        <div className='name-price'>
        <span>samsung</span>
        <span>Rs 15000/-</span>
      </div>
    </div>
    <div className='right-card'></div>
    <button>Remove <RiDeleteBin6Line /></button>
    </div>
  )
}
export default CartCar