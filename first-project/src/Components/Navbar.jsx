import React from 'react'
import logo from "../images/logo.webp"

const Navbar = () => {
  return (
    <div className='navbar'>
        <img src={logo} alt="" />
        <ul>
         <a href='https://online.kfc.co.in/menu'>  <li>MENU</li></a>
           <a href='https://restaurants.kfc.co.in/kfc-regantipalli-restaurants-regantipalli-anantapur-172171/Home'><li>LOCATION</li></a>
            <a href='https://en.wikipedia.org/wiki/KFC'><li>ABOUT</li></a>
            <li>CONTACT</li>
        </ul>
        <button className="login">LOGIN</button>
    </div>
  )
}

export default Navbar