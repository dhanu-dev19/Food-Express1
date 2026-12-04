import React, { useState } from 'react'
import Footer from '../components/molecules/Footer';
import HomeCard from '../components/molecules/Restaurant/HomeCard';
import RestaurantDeal from '../components/molecules/RestaurantDeal';
import '../css/Restaurants.css'

function Restaurants() {




  return(

    <>
    <HomeCard/>
    <RestaurantDeal/>
    <Footer/>
    </>

  )
}

export default Restaurants;