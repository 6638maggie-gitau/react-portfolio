import React from 'react'
import {Link } from "react-router-dom"

const Nav = () => {
  return (
   <nav>
    <div>
        <h1>Margaret</h1>
        <img src="IT Geek Girl.jpeg" alt="" />
        <Link to="/">Home</Link>
        <Link to="/">About</Link>
        <Link to="/">Education</Link>
    </div>
   </nav>
  )
}

export default Nav