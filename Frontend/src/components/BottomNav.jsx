import React from 'react';
import { NavLink } from 'react-router-dom';
import { AiFillHome, AiFillHeart } from "react-icons/ai";
// Using 'BsBookmarkFill' for the Saved icon as seen in the prompt's bottom nav
import { BsBookmarkFill } from "react-icons/bs"; 

const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
        <AiFillHome className="nav-icon" />
        <span>Home</span>
      </NavLink>

    
      <NavLink to="/saved" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
        <BsBookmarkFill className="nav-icon" />
        <span>Saved</span>
      </NavLink>
      
    </nav>
  );
};

export default BottomNav;