import React from "react";
import "./Profile.css";

export default function Profile() {
  return (
    <div id="bg">
      <div className="container">
        <img
          src="https://i.imgur.com/MK3eW3Am.jpg"
          alt="Katherine Johnson"
        />
        <div className="profile-info">
          <h4>Katherine Johnson</h4>
          <p><i>Mathematician</i></p>
        </div>
      </div>
    </div>
  );
}
