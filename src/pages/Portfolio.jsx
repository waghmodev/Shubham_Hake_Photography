import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/Portfolio.css';

import Portrait from '../images/Portrait.jpg';
import nature from '../images/nature.jpg';
import event from '../images/event.jpg';

export default function Portfolio() {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(path);
  };

  return (
    <section>
      <div className="grid">
        <h1 className="portfolio-header">My Portfolio</h1>

        {/* Portfolio Item 1: Portrait */}
        <div
          className="portfolio-item"
          onClick={() => handleNavigate('/portrait')}
          style={{ cursor: 'pointer' }}
        >
          <img src={Portrait} alt="Portrait Series" />
          <div className="content">
            <h3>Engagement </h3>
            <p>Captures the formal union celebration of two families and couples.</p>
          </div>
        </div>

        {/* Portfolio Item 2: Nature */}
        <div
          className="portfolio-item"
          onClick={() => handleNavigate('/nature')}
          style={{ cursor: 'pointer' }}
        >
          <img src={nature} alt="Nature Collection" />
          <div className="content">
            <h3>Pre-Wedding & Wedding </h3>
            <p>Captures rituals, emotions, and memorable moments of a wedding ceremony</p>
          </div>
        </div>

        {/* Portfolio Item 3: Event */}
        <div
          className="portfolio-item"
          onClick={() => handleNavigate('/event')}
          style={{ cursor: 'pointer' }}
        >
          <img src={event} alt="Event Highlights" />
          <div className="content">
            <h3>Cultural & Traditional Events</h3>
            <p>Records festivals, traditions, and cultural rituals in detail.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
