import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="navbar-container">
      <div className="navbar-inner">
        <Link to="/" className="brand-logo" aria-label="BlogSpace Home">
          <span className="brand-mark">B</span>
          <span className="brand-name">BlogSpace</span>
        </Link>

        <nav className="nav-links">
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Feed
          </NavLink>
          <Link to="/create" className="btn btn-primary btn-nav">
            <svg 
              className="btn-icon" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14"/>
            </svg>
            Write Story
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
