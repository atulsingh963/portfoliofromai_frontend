import React from 'react';
import './Profile.css';

export default function Profile({ profile }) {
    if (!profile) return <div className="profile-loading">Loading Profile...</div>;

    return (
        <section id="about" className="profile-section">
            <div className="profile-container">
                <h2 className="section-title">About Me</h2>

                <div className="profile-header">
                    <h3 className="profile-name">{profile.name}</h3>
                    <p className="profile-title">{profile.title}</p>
                    <p className="profile-bio">{profile.bio}</p>
                </div>
            </div>
        </section>
    );
}
