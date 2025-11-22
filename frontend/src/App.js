import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// layout components
import Header from "./components/Header";
import Footer from "./components/Footer";

// page components
import Home0 from "./Pages/Home0.jsx";
// import Home1 from "./Pages/Home1.jsx";
// import Home2 from "./Pages/Home2.jsx";
// import Home3 from "./Pages/Home3.jsx";
import Contact from "./Pages/Contact.jsx";
import Login from "./Pages/login.jsx";
import About from "./Pages/About.jsx";
// import Project from "./Pages/Project.jsx";
// import API from "./services/api.js";

export default function App() {
  return (
    <BrowserRouter>
      <div className="App">

        <Header />
        <Routes>
          <Route path="/" element={<Home0 />} />
          <Route path="/home" element={<Home0 />} />

          {/* <Route path="/home1" element={<Home1 />} />  
          <Route path="/home2" element={<Home2 />} /> 
          <Route path="/home3" element={<Home3 />} />  */}

          <Route path="/contact" element={<Contact/>} />
          <Route path="/contact btn" element={<Contact/>} />

          <Route path="/Footer btn" element={<Contact/>} />   
                       
          <Route path="/About" element={<About/>} />
          <Route path="/about us" element={<About/>} />
          <Route path="/f abt" element={<About/>} />
          
          <Route path="/login" element={<Login/>} />
          <Route path="/login-btn" element={<Login/>} />

          {/* <Route path="/project" element={<Project/>} /> */}
          {/* <Route path="/api" element={<API/>} /> */}

        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
