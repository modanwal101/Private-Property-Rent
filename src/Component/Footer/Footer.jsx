import React from 'react'
import "./Footer.css"
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer id='footer'>
      {/* Top Section */}
      <div className="footertop">
        {/* Contact Info */}
        <div className="box">
          <h3>Contact Us</h3>
          <p>📞 +91 9415215468</p>
          <p>📧 77rohitmodanwal0@gmail.com</p>
          <p>🏠 Address, City</p>
        </div>

        {/* Services */}
        <div className="box">
          <h3>Our Services</h3>
          <ul>
            <li>Home</li>
            <li>Add Listing</li>
            <li>Rent</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="box">
          <h3>Quick Links</h3>
          <ul>
            <li>Knowledge Base</li>
            <li>FAQ</li>
            <li>
              <Link to="/Contactus" className="footer-link">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Branding / CTA */}
        <div className="box">
          <h3 id='logo'>Private Property Rental</h3>
          <Link to="/Contactus">
            <button className="contact-btn">Contact Us</button>
          </Link>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footerbutton">
        <p>© {new Date().getFullYear()} Private Property Rental. All Rights Reserved.</p>
        <p>
          <Link to="/privacy" className="footer-link">Privacy Policy</Link> |{" "}
          <Link to="/terms" className="footer-link">Terms of Use</Link>
        </p>
      </div>
    </footer>
  )
}

export default Footer
