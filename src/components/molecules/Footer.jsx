import React,{useState} from 'react'
import { Link } from 'react-router-dom';
import Input from '../atoms/Input/Input';
import Button from '../atoms/Buttons/Button';
import "../../css/Footer.css"

function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);


  function handleSubscribe(event){

    event.preventDefault();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      setError("Enter a valid email")
      return;
    }
    else{
        setSubscribed(true);
    }
  }

  return (
    <footer className='footer-wrapper'>
     <div className="footer-main">
      <div className="footer-container">
        <div className="footer-brand-col">
          <div className="footer-logo">
              Food <span className="footer-badge">Express</span>
            </div>

            <div className="app-badges">
              <a href="#app-store" className="store-badge-link">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on the App Store"
                  className="store-badge-img"
                />
              </a>
              <a href="#google-play" className="store-badge-link">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="store-badge-img"
                />
              </a>
            </div>
            <p className="company-reg">
              Company # 490039-445, Registered with House of companies.
           </p>
        </div>

        <div className="footer-newsletter-col">
          <h4 className="footer-col-title">Get Exclusive Deals in your Inbox</h4>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
              <Input
              type={"text"}
              placeholder={"youremail@gmail.com"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required={"required"}

              />
             <Button  btnname={"Subscribe"}/>
            </form>

            {subscribed ? (
             <p className="subscribe-success">Thanks for subscribing!</p>
                ) : (
                  error && <p className="error" role="alert">{error}</p>
               )}


            <p className="spam-note">
              we wont spam, read our <Link to="/privacy">email policy</Link>
            </p>

            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                  alt="Facebook"
                />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                  alt="Instagram"
                />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png"
                  alt="TikTok"
                />
              </a>
              <a href="https://snapchat.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2111/2111615.png"
                  alt="Snapchat"
                />
              </a>
            </div>
        </div>


         <div className="footer-links-col">
            <h4 className="footer-col-title">Legal Pages</h4>
            <ul>
              <li><Link to="/not-found">Terms and conditions</Link></li>
              <li><Link to="/not-found">Privacy</Link></li>
              <li><Link to="/not-found">Cookies</Link></li>
              <li><Link to="/not-found">Modern Slavery Statement</Link></li>
            </ul>
          </div>
          <div className="footer-links-col">
            <h4 className="footer-col-title">Important Links</h4>
            <ul>
              <li><Link to="/not-found">Get help</Link></li>
              <li><Link to="/not-found">Add your restaurant</Link></li>
              <li><Link to="/register">Sign up to deliver</Link></li>
              <li><Link to="/not-found">Create a business account</Link></li>
            </ul>
          </div>
      </div>
     </div>

     <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright-text">
            Food Express Copyright 2026, All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <Link to="/not-found">Privacy Policy</Link>
            <Link to="/not-found">Terms</Link>
            <Link to="/not-found">Pricing</Link>
            <Link to="/not-found">Do not sell or share my personal information</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

