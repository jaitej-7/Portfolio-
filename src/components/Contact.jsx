import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact-section">


            <div className="contact-content">
                <h2 className="contact-title">
                    Let’s talk about your next product
                </h2>

                <p className="contact-subtitle">
                    Open to full-time product design roles and focused collaborations on SaaS, AI tools, or design systems.
                </p>

                <a href="mailto:jaitej790@gmail.com" className="contact-cta">
                    Email me <span aria-hidden="true">→</span>
                </a>
            </div>

            <footer className="contact-footer">
                <a href="https://www.linkedin.com/in/jai-tej-17b717262" target="_blank" rel="noopener noreferrer" className="footer-link linkedin">LinkedIn</a>
                <a href="mailto:jaitej790@gmail.com" className="footer-link email">jaitej790@gmail.com</a>
            </footer>
        </section>
    );
};

export default Contact;
