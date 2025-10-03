import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className='container'>
      <img src={logo} alt='Logo' className='logo'/>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/testimonials">Testimonials</Link></li>
        <li><Link to="/contact"><button className='btn'>Contact Us</button></Link></li> 
      </ul>
    </nav>
  );
};

export default Navbar;
