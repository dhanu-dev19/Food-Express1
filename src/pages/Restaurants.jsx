import React, { useState } from 'react'
import Footer from '../components/molecules/Footer';
import HomeCard from '../components/molecules/Restaurant/HomeCard';
import RestaurantDeal from '../components/molecules/RestaurantDeal';
import '../css/Restaurants.css'
import PopularResturants from '../components/molecules/PopularResturants';
import RestaurantInfoCard from '../components/molecules/RestaurantInfoCard';
import RestaurantMap from '../components/molecules/Restaurant/RestaurantMap';
import CustomerReviews from '../components/molecules/CustomerReviews';

function Restaurants() {




  return(

    <>
    <HomeCard/>
    <RestaurantDeal/>
    <RestaurantInfoCard/>
    <RestaurantMap/>
    <CustomerReviews/>
    <PopularResturants
    HeaderName={"Similar Restaurants"}/>
    <Footer/>
    </>

  )
}

export default Restaurants;