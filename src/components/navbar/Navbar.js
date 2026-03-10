import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className='container'>
      <img src={logo} alt='Logo' className='logo'/>

      {/* Hamburger icon */}
      <div className='hamburger' onClick={toggleMenu}>
        <div className='bar'></div>
        <div className='bar'></div>
        <div className='bar'></div>
      </div>

      <ul className={isOpen ? 'open' : ''}>
        <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
        <li><Link to="/services" onClick={() => setIsOpen(false)}>Services</Link></li>
        <li><Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link></li>
        <li><Link to="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link></li>
        <li><Link to="/testimonials" onClick={() => setIsOpen(false)}>Testimonials</Link></li>
        <li>
          <Link to="/contact" onClick={() => setIsOpen(false)}>
            <button className='btn'>Contact Us</button>
          </Link>
        </li> 
      </ul>
    </nav>
  );
};

export default Navbar;
