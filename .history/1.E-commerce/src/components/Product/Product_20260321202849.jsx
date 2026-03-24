import React from "react";
import image1 from "../../assets/image1.jpg"
import image1 from "../../assets/image1.jpg"
image1
import "./Product.css"
function Product({name,image,price,id}){
  return(
    <div className='product'>
      <img src={image} alt=""  />
      <div className="product-details"></div>

      <span className='name'>{name}</span>
      <span className="price">Rs {price}</span>
      <button>Add + </button>

    </div>
  )
}
export default Product