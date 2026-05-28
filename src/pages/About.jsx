import { useNavigate } from 'react-router-dom';

import '../style/About.css';
import aboutMe from '../images/aboutMe.jpg';  

export default function About() {

  const navigate = useNavigate();

  return (
    <section className="about-section">
      <div className="about-content">
        <div className="about-text-container">
          <h2 className="about-title">About Me</h2>
          <p className="about-text">
            I’m a passionate photographer capturing timeless memories. Specializing in portraits, nature, and events. Every photo tells a story, and I'm here to help you tell yours.
          </p>
          <p className="about-bio">
            With over 5 years of experience, I have worked with clients across the Maharastra and Telangana and my work has been featured in several exhibitions. My approach blends creativity with technical skill, ensuring every shot is unique.
          </p>
         
          <div className="about-links">
            <a href="https://www.instagram.com/_shubham_patil_36/" target="_blank" rel="noopener noreferrer">Instagram</a> | 
            <a href="https://www.facebook.com/shubham.hake.1232/" target="_blank" rel="noopener noreferrer">Facebook</a>  
            
          </div>
          <button className="about-btn" onClick={() => navigate('/portfolio')}>
             View Portfolio
          </button>

        </div>

        <div className="about-image-container">
          <img src={aboutMe} alt="About" className="about-image" />
        </div>
      </div>
    </section>
  );
}
