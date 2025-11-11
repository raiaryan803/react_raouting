import React from 'react'
import { Link } from "react-router-dom";
function Nav() {
  return (
    
    <>
      <h1>This is nav page</h1>

      <Link to="/home">
      <button>Home</button>
      </Link>
      <Link to="/contact">
      <button>Contact</button>
      </Link>
      <Link to="/about">
      <button>About</button>
      </Link>
     
    
     </>
  )
}

export default Nav
