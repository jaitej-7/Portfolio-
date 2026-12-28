import React, { useRef, useState, useEffect } from 'react';
import './Work.css';
import { projects } from '../data/projects';
import { Link } from 'react-router-dom';

import FadeUpText from './FadeUpText';

const Work = () => {
    const scrollRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [maxDots, setMaxDots] = useState(projects.length);

    const updatePagination = () => {
        const el = scrollRef.current;
        if (!el) return;
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        const cardWidth = el.scrollWidth / projects.length;
        // Number of meaningful scroll stops on this viewport
        const stops = Math.max(1, Math.round(maxScroll / cardWidth) + 1);
        setMaxDots(stops);
        if (maxScroll <= 1) {
            setActiveIndex(0);
            return;
        }
        const progress = el.scrollLeft / maxScroll;
        const newIndex = Math.round(progress * (stops - 1));
        setActiveIndex(Math.max(0, Math.min(stops - 1, newIndex)));
    };

    useEffect(() => {
        const currentRef = scrollRef.current;
        if (!currentRef) return;
        updatePagination();
        currentRef.addEventListener('scroll', updatePagination, { passive: true });
        window.addEventListener('resize', updatePagination);
        return () => {
            currentRef.removeEventListener('scroll', updatePagination);
            window.removeEventListener('resize', updatePagination);
        };
    }, []);

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = 344; // 320px card + 24px gap
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    return (
        <section className="work-section">
            <div className="work-header">
                <FadeUpText
                    text="How I Turn Ideas Into Experiences"
                    className="text-[24px] md:text-[36px] font-['Noto_Sans'] font-semibold text-[#292929] leading-[1.2] mb-2 max-w-4xl mx-auto px-4"
                    delay={0.2}
                />
                <p className="work-subtitle">
                    Selected case studies across enterprise SaaS, AI recruitment, EdTech, and design systems.<br className="hidden md:block" />
                    Each one covers the research, tradeoffs, and measurable outcome.
                </p>
            </div>

            <div className="carousel-container">
                <button onClick={() => scroll('left')} className="nav-button left-btn" aria-label="Previous project">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <div className="carousel-track" ref={scrollRef}>
                    {projects.map((item) => (

                        <Link
                            key={item.id}
                            to={`/project/${item.id}`}
                            className="work-card group cursor-pointer block"
                        >
                            <div className="card-image-container relative overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="card-image transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="card-content mt-4">
                                <div className="flex items-center gap-3 mb-2">
                                    <h3 className="font-bold text-lg text-[#111] group-hover:text-[#0077b6] transition-colors">{item.title}</h3>
                                    <span className="case-study-tag">Case Study</span>
                                </div>
                                <p className="card-description text-sm text-gray-500 leading-relaxed line-clamp-3">
                                    {item.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>


                <button onClick={() => scroll('right')} className="nav-button right-btn" aria-label="Next project">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>
            </div>

            {maxDots > 1 && (
                <div className="flex justify-center items-center gap-2 mt-8 mb-24 md:mb-12">
                    {Array.from({ length: maxDots }).map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                const el = scrollRef.current;
                                if (el) {
                                    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
                                    const targetLeft = maxDots > 1 ? (idx / (maxDots - 1)) * maxScroll : 0;
                                    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
                                    setActiveIndex(idx);
                                }
                            }}
                            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === idx ? 'bg-[#0077b6] w-8' : 'bg-gray-300 hover:bg-gray-400 w-2.5'}`}
                            aria-label={`Go to slide ${idx + 1}`}
                            aria-current={activeIndex === idx ? 'true' : undefined}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default Work;
