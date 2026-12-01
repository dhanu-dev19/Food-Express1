import { useState } from 'react'
import Navbar from './components/Navbar'
import { Route,BrowserRouter,Routes } from 'react-router-dom'
import Home from './components/Home'
import SpecialOffer from './components/SpecialOffer'
import Restaurants from './components/Restaurants'
import TrackOrder from './components/TrackOrder'
import Login from './components/Login'
import Register from './components/Register'
import BrowserMenu from './components/BrowserMenu'

function App() {


  return (
    <>
     <BrowserRouter>
     <Navbar/>

     <Routes>
     <Route path='/' element={<Home/>} />
     <Route path='/browser-menu' element={<BrowserMenu/>}/>
     <Route path='/special-offers' element={<SpecialOffer/>}/>
     <Route path='/restaurants' element={<Restaurants/>}/>
     <Route path='/track-order' element={<TrackOrder/>} />
     <Route path="/login" element={<Login />} />
     <Route path="/register" element={<Register/>} />
     </Routes>
     </BrowserRouter>


    </>

  )
}

export default App
