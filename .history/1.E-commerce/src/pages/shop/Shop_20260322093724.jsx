import React from "react";
 import "./Shop.css"
 import {cat}
function Shop(){
  return(
    <div className="shop">
     
     <div className="category-section">
       {category.slice(0,5)     .map((item)=>(
         <div className="category-card" onClick ={()=>{
           filterProducts(item.name)
         }
     
         }>
           <img src={item.image} alt='' />
           <span>{item.name}</span>
         </div>
       
       ))}
         </div>
    </div>
  )
}

export default Shop