import React from "react";

function ProfileCard({ name, role, location, bio, image, tag, accent }) {
  return (
    <article className="profile-card" style={{ "--accent": accent }}>
      <div className="profile-image-wrap">
        <img src={image} alt={`Illustrated portrait of ${name}`} />
        <span className="profile-tag">{tag}</span>
      </div>
      <div className="profile-info">
        <p className="eyebrow">{location}</p>
        <h3>{name}</h3>
        <p className="profile-role">{role}</p>
        <p className="profile-bio">{bio}</p>
      </div>
    </article>
  );
}

export default ProfileCard;