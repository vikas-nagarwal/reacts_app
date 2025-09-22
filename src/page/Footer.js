import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
function Footer() {
  return (
    <div className="footer-bg">
      <div className="container mt-5 footer">
        <div className="row">
          <div className="col-md-3">
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Contact</li>
              <li>Blog</li>
            </ul>
          </div>
          <div className="col-md-3">
            <ul>
              <li>FAQ</li>
              <li>Support</li>
              <li>Terms</li>
              <li>Privacy</li>
              <li>Careers</li>
            </ul>
          </div>
          <div className="col-md-3">
            <ul>
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
              <li>YouTube</li>
            </ul>
          </div>
          <div className="col-md-3">
            <ul>
              <li>Address</li>
              <li>Phone</li>
              <li>Email</li>
              <li>Newsletter</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
