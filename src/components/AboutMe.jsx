import React from 'react';
import './AboutMe.css';
import JaiImage from '../assets/jai.webp';

const AboutMe = () => {
    return (
        <section className="about-container">

            {/* Left Column: Polaroid */}
            <div className="polaroid-wrapper w-[150px] md:w-[300px]">
                <div>
                    <img
                        src={JaiImage}
                        alt="Jai Tej"
                        className="polaroid-img"
                    />
                </div>
            </div>

            {/* Right Column: Content */}
            <div className="content-wrapper">
                <h2 className="about-headline">
                    Hi, I’m Jai Tej — UI/UX Engineer <br className="hidden md:block" />
                    &amp; Product Designer
                </h2>
                <p className="about-description">
                    3 years designing SaaS platforms, design systems, and AI workflows in Hyderabad.
                    I bridge design and code using Figma, MCPs, and modern front-end tools.
                </p>
            </div>

            {/* 
                The reference image showed a drone/radio here. 
                Use 'soi_bot.glb' or similar if intended, but user asked to remove the folder.
                Leaving this space clean for now as requested.
             */}

        </section>
    );
};

export default AboutMe;
