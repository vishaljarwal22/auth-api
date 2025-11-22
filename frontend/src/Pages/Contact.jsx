import React from "react"; 
import { Link } from "react-router-dom"

const Contact = () => {
  return (
    <div class="card bg-dark text-white">
  <div class="home3">
    <div class="signup-container">
      <form class="signup-form">
        <h2>SIGN UP</h2>

        <div class="input-group">
          <i class="fa fa-user"></i>
          <input type="text" placeholder="First name" />
        </div>

        <div class="input-group">
          <i class="fa fa-id-badge"></i>
          <input type="text" placeholder="Last name" />
        </div>

        <div class="input-group">
          <i class="fa fa-envelope"></i>
          <input type="email" placeholder="E-mail" />
        </div>

        <div class="input-group">
          <i class="fa fa-star"></i>
          <input type="password" placeholder="Password" />
          <small>At least 8 characters and 1 digit</small>
        </div>

        <label class="newsletter">
          <input type="checkbox" checked /> Subscribe to our newsletter
        </label>

        <button type="submit" class="signin-btn">SIGN IN</button>

        <p class="or-text">or sign up with:</p>

        <Link to ="/login-btn" className='login-btn'>login </Link> 
        
        <div class="social-icons">
          <i class="fab fa-facebook-f"></i>
          <i class="fab fa-twitter"></i>
          <i class="fab fa-linkedin-in"></i>
          <i class="fab fa-github"></i>
        </div>

        <p class="terms">
          By clicking <strong>Sign up</strong> you agree to our
          <a href="#"> terms of service</a>
        </p>
      </form>
    </div>
  </div>
</div>
  );
};

export default Contact;