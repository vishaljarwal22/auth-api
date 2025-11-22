import React from 'react'
import {Link} from "react-router-dom"

const Footer = () => {
  return (
    <div className='footer' >
      <footer class="custom-footer">
  <section class="social-section">
    <div class="social-text">Get connected with us on social networks:</div>
    <div class="social-icons">
      <a href="#"><i class="fab fa-facebook-f"></i></a>
      <a href="#"><i class="fab fa-twitter"></i></a>
      <a href="#"><i class="fab fa-google"></i></a>
      <a href="#"><i class="fab fa-instagram"></i></a>
      <a href="#"><i class="fab fa-linkedin"></i></a>
      <a href="#"><i class="fab fa-github"></i></a>
    </div>
  </section>

  <section class="links-section">
    <div class="footer-grid">
      <div class="footer-box">
        <h6>MEHRA HOME DEVELOPER</h6>
        <p>MHD Construction Group is committed to excellence, innovation, and sustainability. We deliver high-quality, reliable construction solutions, ensuring strong, future-ready structures with precision, integrity, and client satisfaction at every step.</p>
      </div>
      <div class="footer-box">
        {/* <h6>Products</h6> */}
        <ul>
          <li><Link to = "/home">Home</Link></li>
          <li><Link to = "/f abt">About Us</Link></li>
          <li><a href="#">Commercial & Residential</a></li>
          <li><a href="#">Luxury Building</a></li>
           <li><a href="#">Swimming Pools</a></li>
        </ul>
      </div>
      <div class="footer-box">
        {/* <h6>Useful Links</h6> */}
        <ul>
          <li><a href="#">Knock Down Rebuild</a></li>
          <li><a href="#">Shop Fitouts</a></li>
          <li><a href="#">All Type of Construction</a></li>
          <li><Link to = "/proj">Projects</Link></li>
          <li><Link to = "/Footer btn">Contact Us</Link></li>
        </ul>
      </div>
      <div class="footer-box">
        <h6>Contact</h6>
        <p><i class="fas fa-home"></i>MEHRA HOME DEVELOPER</p>
        <p><i class="fas fa-envelope"></i> info@example.com</p>
        <p><i class="fas fa-phone"></i> +91 *** *** ****</p>
        <p><i class="fas fa-insta id"></i>vishal_jarwal_01</p>
      </div>
    </div>
  </section>

  <div class="copyright">
    © 2021 Copyright: <a href="https://mdbootstrap.com/">MDBootstrap.com</a>
  </div>
</footer>
  </div>
  )
}

export default Footer
