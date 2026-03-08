import React from "react"
import { Link } from "react-router-dom"
import "./Nav.css";
const Nav = () => {
  return (
    <>
    <nav className='nav-bar'>
      <div className='logo'>
      <img className='image' src="IT Geek Girl.jpeg" alt="" />
       <span>Margaret</span>
       </div>
        <div className='nav-links'>
        <Link to="/">Home</Link>
        <Link to="/about"> About</Link>
        <Link to="/contact"> Contact</Link>
        </div>
    </nav>
    
    </>
  )
}

export default Nav;