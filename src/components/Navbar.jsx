
import React from "react";
import "../styles/Navbar.css";
import logo from "../assets/image-7.webp";

function Navbar() {
  const handleMenuClick = () => {
    // Open menu page in a new tab
    window.open("/#menu", "_blank"); // "_blank" opens a new tab
  };

  const handleJoinClick = () => {
    window.location.hash = "#signup"; // Join form can stay in same tab
    window.scrollTo(0, 0);
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="Logo" className="logo" />
        <p onClick={handleMenuClick} style={{ cursor: "pointer" }}>
          Menu
        </p>
        <p>Rewards</p>
        <p>Gift Cards</p>
      </div>
      
      <div className="nav-right">
        <p style={{ cursor: "pointer" }}>Find a store</p>
        <p onClick={handleJoinClick} style={{ cursor: "pointer" }}>
          Join now
        </p>
        <p style={{ cursor: "pointer" }}>Sign in</p>
      </div>
    </nav>
  );
}


export default Navbar;



