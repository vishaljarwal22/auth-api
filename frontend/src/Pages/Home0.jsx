import React from "react";
import Home1 from "./Home1";
import Home2 from "./Home2";
import { Link } from "react-router-dom"
 
const Home0 = () => {
  return (
    <div>
      <div className="ram">
        <div class="hero-section">
          <div class="overlay"></div>
          <div class="hero-content">
            <h1>Interior Designers in Jaipur</h1>
            <p>
              Design your perfect home with expert interior designers in Jaipur
            </p>
          </div>
          <Link  to="/about us">About us</Link>
        </div>
      </div>
      <Home1 />
      <Home2 />
    </div>
  );
};

export default Home0;
