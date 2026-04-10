import React from 'react';
import './Contact.css';

export default function Contact({ profile }) {
    if (!profile) return null;

    return (
        <section id="contact" className="contact-section">
            <h2 className="section-title">Get In Touch</h2>

            <div className="contact-wrapper">
                <div className="contact-info">
                    <div className="contact-card">
                        <div className="contact-icon">📧</div>
                        <div>
                            <h3>Email</h3>
                            <a href={`mailto:${profile.email}`}>{profile.email}</a>
                        </div>
                    </div>

                    <div className="contact-card">
                        <div className="contact-icon">📱</div>
                        <div>
                            <h3>Phone</h3>
                            <p>{profile.phone}</p>
                        </div>
                    </div>

                    <div className="contact-card">
                        <div className="contact-icon">📍</div>
                        <div>
                            <h3>Location</h3>
                            <p>{profile.location}</p>
                        </div>
                    </div>
                </div>

                <div className="social-connect">
                    <h3>Connect with me</h3>
                    <div className="social-buttons">
                        {profile.social?.linkedin && (
                            <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn linkedin">
                                LinkedIn
                            </a>
                        )}
                        {profile.social?.github && (
                            <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="social-btn github">
                                GitHub
                            </a>
                        )}
                        {profile.social?.twitter && (
                            <a href={profile.social.twitter} target="_blank" rel="noopener noreferrer" className="social-btn twitter">
                                Twitter
                            </a>
                        )}
                        {profile.resume && (
                            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="social-btn resume">
                                Download Resume
                            </a>
                        )}
                    </div>
                </div>
            </div>

            <footer className="footer">
                <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
            </footer>
        </section>
    );
}
