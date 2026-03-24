import React from 'react'
import Nav from '../../components/nav/Nav'

import  bg from '../../assets/bg0.gif'

import "./Home.css"
import { category } from '../../Category'
import Product from '../../components/Product/Product'
import { dummydata } from '../../dummydata'


function Home(){
  return(

    <div  className='home'>


<div className='hero-bg'>
  <img src={bg}  alt=""  />
</div>

<div className="category-section">
  {category.slice(0,5)     .map((item,index)=>(
    <div className="category-card" key ={index}>
      <img src={item.image} alt='' />
      <span>{item.name}</span>
    </div>
  
  ))}
    </div>

    <h1>Trending Products</h1>

    <div className="product-section">
        //    {dummydata.map((item)=>(
         // <Product name ={item.name} price={item.price}
        //  image={item.image} />
       // ))}
        {dummydata.map((item)=>(
  <Product 
    key={item.id}
    id={item.id}
    name={item.name} 
    price={item.price}
    image={item.image} 
  />
))}
      </div>
    
    </div>
  )
}
export default Home