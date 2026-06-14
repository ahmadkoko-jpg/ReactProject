import React from "react";
import { company_logos } from "../assets/assets";

function Companies() {
  return (
    <div className="trust">
      <h2>Trusted by Leading Companies</h2>

      <div className="logos">
        {company_logos.map((logo, i) => (
          <img key={i} src={logo} alt="company logo" />
        ))}
      </div>
    </div>
  );
}

export default Companies;