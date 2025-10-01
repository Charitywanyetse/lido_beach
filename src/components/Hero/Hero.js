
import React from 'react'
import "./Hero.css"
import beach from "../../assets/BEACH.png"

const Hero = () => {
  return (
    <div className='hero container'
      style={{ 
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${beach})` 
      }}>
        <div className='hero-text'>
          <h1> Welcome to Lido Beach</h1>
          <p>Discover the beauty of Lido Beach, where golden sands
            meet crystal waves. Whether you’re seeking relaxation, adventure, 
            or quality time with loved ones, our shores are the perfect escape.
             Bask in the sun, enjoy the breeze, and create unforgettable memories by the sea</p>
             <button className='btn'>Plan Your Visit</button>
        </div>

      
    </div>
  )
}

export default Hero
