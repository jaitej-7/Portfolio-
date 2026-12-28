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
                    I’m Jai Tej, a product designer <br className="hidden md:block" />
                    building clear software for <br className="hidden md:block" />
                    complex teams
                </h2>
                <p className="about-description">
                    I’m a UI/UX &amp; Product Designer based in Hyderabad focused on enterprise SaaS,
                    AI workflows, and scalable Figma design systems. I also code my own frontends so
                    what ships matches the design.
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
