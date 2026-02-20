import React from "react";
import profileImg from "../assets/profile.jpg";


const About = () => {
  return (
    <div className="about-page">
      
      
      {/* Content Section */}
      <section className="about-content">
        <div className="about-left">
          <div className="image-frame">
            <img src={profileImg} alt="Profile" className="profile-image" />
            <div className="camera-badge">
              <span>📸</span>
            </div>
          </div>
          
          <div className="stats-box">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Photo Shoots</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">8+</span>
              <span className="stat-label">Years Exp</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>

        <div className="about-right">
          <h2>Alex Morgan</h2>
          <p className="bio">
            Hi! I'm Alex, a documentary and portrait photographer based in New Delhi. 
            Mera camera mera constant companion hai - chahe woh Delhi ki galiyan ho, 
            Varanasi ke ghats hoon, ya phir kisi shaadi ki khushiyan. Main un lamhon ko 
            capture karta hoon jo log kabhi bhool nahi paate.
          </p>
          
          <p className="bio-second">
            Photography mere liye sirf click karne ka naam nahi, balki stories sunne ka 
            zariya hai. Main real emotions, candid moments aur unchi social situations 
            ko frame karna pasand karta hoon. Har photo mein ek alag kahaani hoti hai, 
            aur main woh kahaani dikhana chahta hoon.
          </p>

          <h3>Photography Expertise</h3>
          <div className="skills-grid">
            <div className="skill-item">
              <span className="skill-name">Wedding Photography</span>
              <div className="skill-bar">
                <div className="skill-level" style={{width: '98%'}}></div>
              </div>
            </div>
            
            <div className="skill-item">
              <span className="skill-name">Portrait Photography</span>
              <div className="skill-bar">
                <div className="skill-level" style={{width: '95%'}}></div>
              </div>
            </div>
            
            <div className="skill-item">
              <span className="skill-name">Street Photography</span>
              <div className="skill-bar">
                <div className="skill-level" style={{width: '92%'}}></div>
              </div>
            </div>
            
            <div className="skill-item">
              <span className="skill-name">Documentary</span>
              <div className="skill-bar">
                <div className="skill-level" style={{width: '90%'}}></div>
              </div>
            </div>
            
            <div className="skill-item">
              <span className="skill-name">Event Coverage</span>
              <div className="skill-bar">
                <div className="skill-level" style={{width: '94%'}}></div>
              </div>
            </div>
            
            <div className="skill-item">
              <span className="skill-name">Photo Editing</span>
              <div className="skill-bar">
                <div className="skill-level" style={{width: '88%'}}></div>
              </div>
            </div>
          </div>

          <div className="specialties">
            <h3>Shoot Locations</h3>
            <div className="specialty-tags">
              <span className="tag">📍 Islamabad</span>
              <span className="tag">📍 Karachi</span>
              <span className="tag">📍 Lahore</span>
              <span className="tag">📍 Multan</span>
              <span className="tag">📍 Bahawalpur</span>
              <span className="tag">📍 Rawalpindi</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;