import React, { useState } from 'react'
import Footer from '../components/molecules/Footer';
import HomeCard from '../components/molecules/Restaurant/HomeCard';
import RestaurantDeal from '../components/molecules/RestaurantDeal';
import '../css/Restaurants.css'
import PopularResturants from '../components/molecules/PopularResturants';

function Restaurants() {




  return(

    <>
    <HomeCard/>
    <RestaurantDeal/>
    <PopularResturants />
    <Footer/>
    </>

  )
}

export default Restaurants;