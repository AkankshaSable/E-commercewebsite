import React from "react";
 import "./Shop.css"
 import { category } from "../../Category";
function Shop(){
      
  

  return(
    <div className="shop">
     
     <div className="category-section">
       {category   .map((item)=>(
         <div className="category-card" onClick ={()=>{
           filterProducts(item.name)
         }
     
         }>
           <img src={item.image} alt='' />
           <span>{item.name}</span>
         </div>
       
       ))}
         </div>

         <div className="product-section">
      
         {cate. slice(0,7).map((item)=>(
          <Product name ={item.name} price={item.price}
         image={item.image} />
        ))}
      </div>
    </div>
  )
}

export default Shop