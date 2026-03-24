import React from 'react'
import Nav from '../../components/nav/Nav'

import  bg from '../../assets/bg0.gif'

import "./Home.css"

function Home(){
  return(

    <div  className='home'>
<Nav/>

<div className='hero-bg'>
  <img src={bg}  alt=""  />
</div>
    </div>
  )
}
export default Home