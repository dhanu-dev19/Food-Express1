
import React, {useState} from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import '../../css/Navbar.css'
function Navbar() {

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  return (
     <header className='navbar-container'>
       <nav className='navbar'>
      <div className="brand-title" onClick={() =>{navigate('/'); closeMenu();} }>Food <span className="brand-badge">Express</span></div>

      <button
       className='hamburger'
       onClick={()=> setMenuOpen(!menuOpen)}
       aria-label='Toggle Menu'>
       {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-menu ${menuOpen ? 'open': ''}`}>
      <div className="nav-links">
      <NavLink to={'/'} className='nav-item' onClick={closeMenu}>Home</NavLink>
      <NavLink to={'/browser-menu'} className='nav-item' onClick={closeMenu}>Browser Menu</NavLink>
      <NavLink to={'/special-offers'} className='nav-item'  onClick={closeMenu}>Special Offers</NavLink>
      <NavLink to={'/restaurants'} className='nav-item'  onClick={closeMenu}>Restaurants</NavLink>
      <NavLink to={'/track-order'} className='nav-item'  onClick={closeMenu}>Track Order</NavLink>
      <NavLink to={'/login'} className='login-btn'  onClick={closeMenu}><span className="user-icon">👤</span>Login/SignUp</NavLink>
      </div>
      </div>

     </nav>
     {/* <hr className='nav-divider'/> */}
     </header>


  )
}
export default Navbar;

