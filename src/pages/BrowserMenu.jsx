
import React from 'react'
import Footer from '../components/molecules/Footer'
import DealsCards from '../components/molecules/DealsCards'
import BrowserImage from '../assets/images/browser-Menu.png'
import ImageContainer from '../components/atoms/ImageContainer'

function BrowserMenu() {
  return (
    <>
     <ImageContainer
      src={BrowserImage}
      alt={"Menu Banner Image"}
     />
     <DealsCards
     HeaderName={"Browse your next craving !! "}
     />
    <Footer/>
    </>

  )
}

export default BrowserMenu
