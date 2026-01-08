import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/about">About Us</Link>
      <Link to="/services">Services</Link>
      <Link to="/pricelist">Price List</Link>
      <Link to="/reviews">Reviews</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/booking">Booking</Link> 
      <Link to="/login">Login</Link>
    </nav>
  );
};

export default Navbar;


