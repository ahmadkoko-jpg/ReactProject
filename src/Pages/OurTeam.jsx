import React from 'react';
import { teamData } from '../assets/assets';
import './OurTeam.css'

const OurTeam = () => {
  return (
    <div className='Team'>
      <h2>Meet the team</h2>
      <p>
        A passionate team of digital experts dedicated to your brands <br /> success.
      </p>

      <div className="cardey">
        {teamData.map((member, index) => (
          <div className="cardes" key={index}>
            <img src={member.image} alt={member.name} />
            <div className="info">
              <h2>{member.name}</h2>
              <span>{member.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;