import React from 'react'
import "./CartCard.css"
import CartCard from '../components/CartCard/CartCard'
function CartCard(){
  return(
    <div className='Cartcard'>
      <div className='left-card'>
        <img src="" alt=""/>
        <div className='name-price'>
        <span></span>
        <span></span>
      </div>
    </div>
    <div className='right-card'></div>
    <button>Remove</button>
    </div>
  )
}
export default CartCard