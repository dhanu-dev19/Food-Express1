import React,{lazy, useState} from "react";
import HeroImage from '../assets/images/main-desktop.png';
import DealsCards from "../components/molecules/DealsCards";
import PopularResturants from "../components/molecules/PopularResturants";
import KnowMoreAboutUs from "../components/molecules/KnowMoreAboutUs";
import StatsBanner from "../components/molecules/StatsBanner";
import Button from "../components/atoms/Buttons/Button";
import Input from "../components/atoms/Input/Input";
import Footer from "../components/molecules/Footer";
import "../css/Home.css"

function Home(){

  const [pincode, setPincode] = useState("");
  const [error , setError]   = useState("");

  function handleSearch(event){
     event.preventDefault();

     if(!/^[1-9][0-9]{5}$/.test(pincode)){
      setError("Invalid pincode format e.g 500777");
      return;
     }


     alert(`Congrats! We deliver your destination ${pincode} `)
     setError("");
     setPincode("");
  }
  return(
    <>
    <div className="home-page">
     <div className="hero-container">
    <img src={HeroImage} alt="Hero banner" className="hero-image"/>
    <form className="hero-search-wrapper" onSubmit={handleSearch}>
      <label htmlFor="pincode-input" className="hero-label">
          Enter a Pincode to see what we deliver
      </label>
      <div className="search-pill">

       <Input
       id={"pincode-input"}
       type={"text"}
       name={"pincode"}
       value={pincode}
       placeholder={"Enter pincode e.g 500777"}
       onChange={(e) => setPincode(e.target.value)}
       className={"search-input"}
       required={"required"}
       />
       <Button btnname={"Search"} classname={"search-button"}/>

      </div>

        {error && <p className="error-message">{error}</p>}
    </form>
      </div>
      <DealsCards/>
      <PopularResturants
      HeaderName={"Popular Restaurants"}/>
      <KnowMoreAboutUs />
      <StatsBanner/>

    </div>
    <Footer/>
    </>






  )
}

export default Home;