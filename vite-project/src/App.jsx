import React, { useState } from 'react';
import { FaBars, FaTimes, FaYoutube, FaInstagram, FaFacebook, FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';
import { GiMeditation, GiBurningEmbers } from 'react-icons/gi';
import { MdOutlineSelfImprovement } from 'react-icons/md';
import { GrYoga } from "react-icons/gr";
import './App.css';

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <div className="App">
      <div className={`mobile-nav ${isNavOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={toggleNav}><FaTimes /></button>
        <ul>
          <li><a href="#home" onClick={toggleNav}>Home</a></li>
          <li><a href="#classes" onClick={toggleNav}>Classes</a></li>
          <li><a href="#about" onClick={toggleNav}>About</a></li>
          <li><a href="#teachers" onClick={toggleNav}>Teachers</a></li>
          <li><a href="#contact" onClick={toggleNav}>Contact</a></li>
        </ul>
      </div>

      <header>
        <div className="container">
          <div className="logo">SB Yogalaya</div>
          <nav className="desktop-nav">
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#classes">Classes</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#teachers">Teachers</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <button className="mobile-menu-btn" onClick={toggleNav}><FaBars /></button>
        </div>
      </header>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Find Your Balance at SB Yogalaya</h1>
          <p>Discover inner peace and strength through our yoga classes</p>
          <button className="cta-btn">Join Today</button>
        </div>
      </section>

      <section id="classes" className="classes">
        <h2 className="section-title">Our Classes</h2>
        <div className="class-cards">
          <div className="class-card"><GrYoga className="class-icon" /><h3>Hatha Yoga</h3><p>Traditional yoga practice focusing on postures and breathing</p></div>
          <div className="class-card"><GiBurningEmbers className="class-icon" /><h3>Vinyasa Flow</h3><p>Dynamic movement synchronized with breath</p></div>
          <div className="class-card"><MdOutlineSelfImprovement className="class-icon" /><h3>Yin Yoga</h3><p>Slow-paced style with poses held for longer periods</p></div>
          <div className="class-card"><GiMeditation className="class-icon" /><h3>Meditation</h3><p>Guided sessions to calm the mind and reduce stress</p></div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <h2 className="section-title">About SB Yogalaya</h2>
            <p>Founded in 2015, SB Yogalaya has been helping people find balance and wellness through authentic yoga practice. Our studio is a peaceful oasis where students of all levels can explore the transformative power of yoga.</p>
            <p>We believe yoga is for everybody and every body. Our experienced teachers create a welcoming environment where you can grow at your own pace.</p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=500&q=60" alt="Yoga studio" />
          </div>
        </div>
      </section>

      <section id="teachers" className="teachers">
        <h2 className="section-title">Meet Our Teachers</h2>
        <div className="teacher-cards">
          <div className="teacher-card"><img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=60" alt="Teacher 1" /><h3>Sarah Johnson</h3><p>Hatha & Yin Yoga</p><p>15 years experience</p></div>
          <div className="teacher-card"><img src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=500&q=60" alt="Teacher 2" /><h3>Michael Chen</h3><p>Vinyasa Flow</p><p>10 years experience</p></div>
          <div className="teacher-card"><img src="https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=500&q=60" alt="Teacher 3" /><h3>Priya Sharma</h3><p>Meditation & Pranayama</p><p>20 years experience</p></div>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2 className="section-title">Contact Us</h2>
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-item"><FaMapMarkerAlt className="contact-icon" /><p>123 Peaceful Lane, Serenity City</p></div>
            <div className="contact-item"><FaPhone className="contact-icon" /><p>(123) 456-7890</p></div>
            <div className="contact-item"><FaEnvelope className="contact-icon" /><p>info@sbyogalaya.com</p></div>
            <div className="social-links">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} SB Yogalaya. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;