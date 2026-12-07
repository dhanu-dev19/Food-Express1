import React,{useState} from 'react'
import  HeroResImage from '../../../assets/images/main-restaurant.png'
import Header from '../../atoms/Headers/Header';
import Input from '../../atoms/Input/Input';
import ImageContainer from '../../atoms/ImageContainer';
function HomeCard() {
  const [searchMenu, setSearchMenu] = useState("");
  return (
    <div className="restaurant-page">
      {/* <div className="res-hero-container">
        <img src={HeroResImage} alt="Restuarnt Banner" className="res-hero-image" />
      </div> */}
      <ImageContainer src={HeroResImage} alt={"Restuarnt Banner"} className={"res-hero-image"}/>

      <div className="res-menu-header">
        <Header  className={'res-menu-title'} headername={"All Offers from McDonald's East London"} />

        <div className="res-search-box">
          <span className="res-search-icon">🔍︎</span>
          <Input
          type={"text"}
          placeholder={"Search from menu..."}
          value={searchMenu}
          onChange={(e) => setSearchMenu(e.target.value)}
          />
        </div>
      </div>

    </div>
  )
}

export default HomeCard