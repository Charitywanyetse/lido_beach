import React from 'react'
import "./Navbar.css"
import logo from "../../assets/logo.png"


const Navbar = () => {
  return (
    <nav className='container'>
      <img src={logo} alt='' className='logo'/>
      <ul>
        <li>Home</li>
        <li>Services</li>
        <li>About us</li>
        <li>Gallery</li>
        <li>Testmonials</li>
        <li><button className='btn'>contact us</button ></li>
      </ul>
    </nav>
  )
}

export default Navbar
