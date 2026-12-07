import React from 'react'
import Footer from '../components/molecules/Footer';
import DealsCards from '../components/molecules/DealsCards';
import ImageContainer from '../components/atoms/ImageContainer';
import SpecialOfferImage from '../assets/images/Special-Offer.png'

function SpecialOffer() {


  return (
      <>
      <ImageContainer
      src={SpecialOfferImage}
      alt={"Specail Offer Banner Image"}
      />

      <DealsCards
       HeaderName={"More flavor in every bite, less on the bill !!"}
      />
      <Footer/>
      </>
  )
}

export default SpecialOffer;