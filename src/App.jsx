import { lazy, useState } from 'react'
import Navbar from './components/molecules/Navbar'
import { Route,BrowserRouter,Routes } from 'react-router-dom'
import Home from './pages/Home'
import Restaurants from './pages/Restaurants'
import TrackOrder from './pages/TrackOrder'
import Login from './pages/Login'
import Register from './pages/Register'
import BrowserMenu from './pages/BrowserMenu'
import NotFoundPage from './pages/NotFoundPage'


const SpecialOffer = lazy(() => import('./pages/SpecialOffer'));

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
     <Route path='/not-found' element={<NotFoundPage/>} />
     </Routes>
     </BrowserRouter>


    </>

  )
}

export default App
