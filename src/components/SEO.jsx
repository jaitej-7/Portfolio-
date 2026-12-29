import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, image, url, type = 'website', structuredData }) => {
    const siteTitle = "Jai Tej | UI/UX Engineer & Product Designer";
    const defaultDescription = "Portfolio of Jai Tej, a UI/UX Engineer & Product Designer with 3 years of experience in cloud-based SaaS, enterprise platforms, design systems, conversational UX, and MCP-driven design engineering.";
    const defaultKeywords = "Best UIUX Desinger in hyd, Best UIUX Designer in hyd, Best UI/UX Designer in Hyderabad, UI UX Designer Hyderabad, Product Designer Hyderabad, Jai Tej, UI/UX Engineer, Product Designer, UX/UI Design, Design Systems, Quantum, Fluent, MCP, Canvas-to-Code, React Developer, Portfolio, Web Design, B2B SaaS Product Designer, Interaction Designer, Figma Designer, User Research, Wireframing, Prototyping, HireSync, GradArena, GA Grid, Enterprise UX, AI Designer";
    const defaultImage = "https://jaidesigner.netlify.app/og-image.jpg";
    const siteUrl = "https://jaidesigner.netlify.app";

    const resolvedImage = image || defaultImage;
    const resolvedUrl = url || siteUrl;
    const resolvedTitle = title ? `${title} | Jai Tej` : siteTitle;

    const personSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Jai Tej",
        "email": "mailto:jaitej790@gmail.com",
        "url": siteUrl,
        "jobTitle": "UI/UX Engineer & Product Designer",
        "image": defaultImage,
        "description": defaultDescription,
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Hyderabad",
            "addressCountry": "IN"
        },
        "knowsAbout": [
            "UX Design", "UI Design", "Product Design", "Design Systems",
            "Figma", "React", "Enterprise SaaS", "AI Products", "User Research",
            "Interaction Design", "Prototyping", "Wireframing"
        ],
        "sameAs": [
            "https://www.linkedin.com/in/jai-tej-17b717262/",
            "https://github.com/jaitej-7"
        ],
        "worksFor": {
            "@type": "Organization",
            "name": "Open to Work — Product Designer"
        }
    };

    return (
        <Helmet>
            {/* Standard Metadata */}
            <title>{resolvedTitle}</title>
            <meta name="description" content={description || defaultDescription} />
            <meta name="keywords" content={keywords || defaultKeywords} />
            <meta name="author" content="Jai Tej" />
            <meta name="robots" content="index, follow" />
            <link rel="canonical" href={resolvedUrl} />

            {/* Open Graph */}
            <meta property="og:type" content={type} />
            <meta property="og:site_name" content="Jai Tej Portfolio" />
            <meta property="og:locale" content="en_US" />
            <meta property="og:url" content={resolvedUrl} />
            <meta property="og:title" content={resolvedTitle} />
            <meta property="og:description" content={description || defaultDescription} />
            <meta property="og:image" content={resolvedImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content={resolvedTitle} />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={resolvedUrl} />
            <meta name="twitter:title" content={resolvedTitle} />
            <meta name="twitter:description" content={description || defaultDescription} />
            <meta name="twitter:image" content={resolvedImage} />
            <meta name="twitter:image:alt" content={resolvedTitle} />

            {/* Structured Data — Person (default) or custom per page */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData || personSchema)}
            </script>
        </Helmet>
    );
};

export default SEO;
