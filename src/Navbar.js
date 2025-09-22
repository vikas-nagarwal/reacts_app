import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./App.css";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  return (
    <>
      <nav className="navbar ">
        <div className="container">
          <div>
            <img src="image/opi.jpg" alt="Logo" width="120" height="auto" />
          </div>

          <ul>
            <li>
              <Link to="/home">Home</Link>
            </li>
            <li className="dropdown">
              <Link to="/service">Service</Link>
              <ul className="dropdown-menu clearfix">
                <li>
                  <Link to="/seo">SEO</Link>
                </li>
                <li>
                  <Link to="/smo">SMO</Link>
                </li>
                <li>
                  <Link to="/Digital_marketing">Digital Marketing</Link>
                </li>
                <li>
                  <Link to="/mobile_app">Mobile App</Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </nav>
      <Outlet />
    </>
  );
}

export default Navbar;
