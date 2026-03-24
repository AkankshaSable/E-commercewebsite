import React from 'react'
import Home from './pages/home/Home';
import { BrowserRouter } from 'react-router-dom';
import Nav from './components/nav/Nav';
function App(){
  return(
    <>
      <BrowserRouter>

      <Nav/>
      <Foot
      </BrowserRouter>

    </>
  )
}
export default App;


