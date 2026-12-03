import React,{useState} from "react";
import HeroImage from '../assets/images/main-desktop.png';
import DealsCards from "./DealsCards";
import PopularResturants from "./PopularResturants";
import KnowMoreAboutUs from "./KnowMoreAboutUs";
function Home(){

  const [pincode, setPincode] = useState("");
  const [error , setError]   = useState("");

  function handleSearch(event){
     event.preventDefault();

     if(!/^[1-9][0-9]{5}$/.test(pincode)){
      setError("Invalid pincode format e.g 500001");
      return;
     }

     setError("");
     alert(`Congrats! We deliver your destination ${pincode} `)

  }
  return(
    <div className="home-page">
     <div className="hero-container">
    <img src={HeroImage} alt="Hero banner" className="hero-image"/>
    <form className="hero-search-wrapper" onSubmit={handleSearch}>
      <label htmlFor="pincode-input" className="hero-label">
          Enter a Pincode to see what we deliver
      </label>
      <div className="search-pill">
       <input
       id="pincode-input"
       type="text"
       name="pincode"
       value={pincode}
       placeholder="Enter pincode e.g 500000"
       onChange={(e) => setPincode(e.target.value)}
       className="search-input"
       required
       />
       <button type="submit" className="search-button">Search</button>
      </div>

        {error && <p className="error-message">{error}</p>}
    </form>
      </div>
      <DealsCards/>
      <PopularResturants/>
      <KnowMoreAboutUs />
    </div>



  )
}

export default Home;