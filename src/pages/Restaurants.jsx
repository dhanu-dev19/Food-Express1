import React, { useState } from 'react'
import Footer from '../components/molecules/Footer';
import HomeCard from '../components/molecules/Restaurant/HomeCard';
import RestaurantDeal from '../components/molecules/RestaurantDeal';
import '../css/Restaurants.css'
import PopularResturants from '../components/molecules/PopularResturants';
import RestaurantInfoCard from '../components/molecules/RestaurantInfoCard';
import GoogleMap from '../components/molecules/GoogleMap';

function Restaurants() {


 

  return(

    <>
    <HomeCard/>
    <RestaurantDeal/>
    <RestaurantInfoCard/>
    <PopularResturants />
    <Footer/>
    </>

  )
}

export default Restaurants;