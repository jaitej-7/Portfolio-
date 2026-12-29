import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Award, Calendar, BadgeCheck, ExternalLink, X, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import FadeUpText from './FadeUpText';

const items = [
    {
        id: 'figma-makeathon-2026',
        category: 'Achievements',
        badge: '1st Prize',
        title: 'Figma Hackathon 2026 Hyderabad',
        issuer: 'Friends of Figma & Keka HR',
        description: 'Secured First Place at the Figma Hackathon 2026 Hyderabad for rapid prototyping and user-centric product design.',
        icon: Award,
        certificateUrl: '/certificates/figma-makeathon-2026.pdf',
    },
    {
        id: 'upslide-hackathon',
        category: 'Achievements',
        badge: 'Top 2',
        title: 'UpSlide Design Hackathon (2025)',
        issuer: 'UpSlide',
        description: 'Awarded Top 2 for delivering high-impact UI/UX solutions under real-world constraints.',
        icon: Award,
        certificateUrl: '/certificates/upslide-hackathon.pdf',
    },
    {
        id: 'uiux-certification',
        category: 'Certifications',
        badge: 'Certified',
        title: 'UI/UX Certification',
        issuer: 'Certificate of Completion',
        description: 'Completed comprehensive training covering user interface and user experience design fundamentals.',
        icon: BadgeCheck,
        certificateUrl: '/certificates/uiux-certification.pdf',
    },
    {
        id: 'figma-training',
        category: 'Certifications',
        badge: 'Certified',
        title: 'Figma Training',
        issuer: 'Certificate of Completion',
        description: 'Hands-on training covering components, auto-layout, variants, and design workflows in Figma.',
        icon: BadgeCheck,
        certificateUrl: '/certificates/figma-training.pdf',
    },
    {
        id: 'prototyping-and-motion',
        category: 'Certifications',
        badge: 'Certified',
        title: 'Prototyping and Motion Training',
        issuer: 'Certificate of Completion',
        description: 'Completed training focused on interactive prototyping and UI motion design principles.',
        icon: BadgeCheck,
        certificateUrl: '/certificates/prototyping-and-motion.pdf',
    },
    {
        id: 'getting-into-ui-ux',
        category: 'Certifications',
        badge: 'Certified',
        title: 'Getting into UI & UX Training',
        issuer: 'Certificate of Completion',
        description: 'Core training on UI/UX workflows, wireframing, and product design processes.',
        icon: BadgeCheck,
        certificateUrl: '/certificates/getting-into-ui-ux.pdf',
    },
    {
        id: 'getting-started-with-ux',
        category: 'Certifications',
        badge: 'Certified',
        title: 'Getting Started with UX Training',
        issuer: 'Certificate of Completion',
        description: 'Foundational training on user research, usability, and human-centered design.',
        icon: BadgeCheck,
        certificateUrl: '/certificates/getting-started-with-ux.pdf',
    },
];

const tabs = ['All', 'Achievements', 'Events', 'Certifications'];

const Achievements = () => {
    const [activeTab, setActiveTab] = useState('All');
    const [previewItem, setPreviewItem] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [maxDots, setMaxDots] = useState(1);
    const scrollRef = useRef(null);

    useEffect(() => {
        if (!previewItem) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setPreviewItem(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [previewItem]);

    const filtered = activeTab === 'All'
        ? items
        : items.filter((item) => item.category === activeTab);

    const updatePagination = () => {
        const el = scrollRef.current;
        if (!el || filtered.length === 0) return;
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        const cardWidth = el.scrollWidth / filtered.length;
        const stops = Math.max(1, Math.round(maxScroll / cardWidth) + 1);
        setMaxDots(stops);
        if (maxScroll <= 1) {
            setActiveIndex(0);
            return;
        }
        const progress = el.scrollLeft / maxScroll;
        setActiveIndex(Math.max(0, Math.min(stops - 1, Math.round(progress * (stops - 1)))));
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (el) {
            el.scrollTo({ left: 0, behavior: 'auto' });
        }
        setActiveIndex(0);
        const timer = setTimeout(updatePagination, 50);
        window.addEventListener('resize', updatePagination);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', updatePagination);
        };
    }, [activeTab, filtered.length]);

    const scrollCarousel = (direction) => {
        const el = scrollRef.current;
        if (!el) return;
        const amount = 340;
        el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    };

    return (
        <section className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-28 md:pt-14 md:pb-24 text-center font-['Inter',sans-serif]">
            <div className="mb-5">
                <FadeUpText
                    text="Achievements, Events & Certifications"
                    className="text-[22px] sm:text-[26px] md:text-[34px] font-['Noto_Sans'] font-semibold text-[#292929] leading-[1.2] mb-2"
                    delay={0.1}
                />
                <p className="text-xs sm:text-sm md:text-base text-[#4b5563] max-w-xl mx-auto leading-relaxed">
                    Hackathon wins, design events, and certifications earned along the way.
                </p>
            </div>

            {/* Category Tabs — single row on mobile */}
            <div className="inline-flex flex-nowrap items-center justify-start sm:justify-center gap-1 sm:gap-2 mb-5 p-1 rounded-xl bg-gray-100 border border-gray-200 max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab;
                    return (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveTab(tab)}
                            className={`shrink-0 px-3 sm:px-4 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                                isActive
                                    ? 'bg-[#0077b6] text-white shadow-sm'
                                    : 'text-[#374151] hover:bg-white/70'
                            }`}
                            aria-pressed={isActive}
                        >
                            {tab}
                        </button>
                    );
                })}
            </div>

            {filtered.length > 0 ? (
                <div className="relative flex flex-col items-center">
                    <div className="relative w-full flex items-center">
                        {maxDots > 1 && (
                            <button
                                type="button"
                                onClick={() => scrollCarousel('left')}
                                aria-label="Previous certificate"
                                className="hidden md:flex shrink-0 -ml-4 mr-2 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer z-10"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                        )}

                        <div
                            ref={scrollRef}
                            onScroll={updatePagination}
                            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth py-2 px-1 w-full text-left [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {filtered.map((item) => {
                                return (
                                    <article
                                        key={item.id}
                                        role={item.certificateUrl ? 'button' : undefined}
                                        tabIndex={item.certificateUrl ? 0 : undefined}
                                        onClick={item.certificateUrl ? () => setPreviewItem(item) : undefined}
                                        onKeyDown={item.certificateUrl ? (e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                setPreviewItem(item);
                                            }
                                        } : undefined}
                                        className={`snap-start shrink-0 w-[82vw] max-w-[320px] md:w-[310px] rounded-2xl border border-gray-200 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col transition-all duration-200 ${
                                            item.certificateUrl ? 'cursor-pointer hover:border-[#0077b6]/50 hover:shadow-[0_10px_30px_rgba(0,119,182,0.12)] hover:-translate-y-0.5' : ''
                                        }`}
                                    >
                                {item.certificateUrl && (
                                    <div className="relative w-full h-32 bg-gray-100 border-b border-gray-200 overflow-hidden">
                                        <iframe
                                            src={`${item.certificateUrl}#toolbar=0&navpanes=0&scrollbar=0&page=1&view=Fit`}
                                            title={`${item.title} certificate preview`}
                                            scrolling="no"
                                            className="w-[calc(100%+20px)] h-[calc(100%+20px)] -mr-5 -mb-5 pointer-events-none border-0 overflow-hidden"
                                            loading="lazy"
                                        />
                                    </div>
                                )}

                                <div className="p-4 flex flex-col gap-2 flex-1">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <h3 className="text-base font-bold text-[#111827] leading-snug">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs font-medium text-[#4b5563] mt-0.5">
                                                {item.category} · {item.issuer}
                                            </p>
                                        </div>
                                        <span className="shrink-0 inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0077b6]/10 text-[#0077b6]">
                                            {item.badge}
                                        </span>
                                    </div>

                                    <p className="text-xs text-[#374151] leading-relaxed line-clamp-2">
                                        {item.description}
                                    </p>

                                    {item.certificateUrl && (
                                        <div className="mt-auto flex items-center pt-0.5">
                                            <a
                                                href={item.certificateUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                onClick={(e) => e.stopPropagation()}
                                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0077b6] hover:underline"
                                            >
                                                Open PDF
                                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                            </a>
                                        </div>
                                    )}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        {maxDots > 1 && (
                            <button
                                type="button"
                                onClick={() => scrollCarousel('right')}
                                aria-label="Next certificate"
                                className="hidden md:flex shrink-0 ml-2 -mr-4 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer z-10"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    {maxDots > 1 && (
                        <div className="flex justify-center items-center gap-2 mt-4">
                            {Array.from({ length: maxDots }).map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => {
                                        const el = scrollRef.current;
                                        if (!el) return;
                                        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
                                        const targetLeft = maxDots > 1 ? (idx / (maxDots - 1)) * maxScroll : 0;
                                        el.scrollTo({ left: targetLeft, behavior: 'smooth' });
                                        setActiveIndex(idx);
                                    }}
                                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                        activeIndex === idx ? 'bg-[#0077b6] w-8' : 'bg-gray-300 hover:bg-gray-400 w-2.5'
                                    }`}
                                    aria-label={`Go to slide ${idx + 1}`}
                                    aria-current={activeIndex === idx ? 'true' : undefined}
                                />
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="p-8 rounded-2xl border border-dashed border-gray-300 bg-gray-50 text-center max-w-md mx-auto">
                    <div className="w-10 h-10 rounded-lg bg-gray-200/70 text-[#4b5563] flex items-center justify-center mx-auto mb-3">
                        {activeTab === 'Events' ? (
                            <Calendar className="w-5 h-5" aria-hidden="true" />
                        ) : (
                            <BadgeCheck className="w-5 h-5" aria-hidden="true" />
                        )}
                    </div>
                    <p className="text-sm font-medium text-[#374151]">
                        More {activeTab.toLowerCase()} coming soon
                    </p>
                </div>
            )}
            {/* Full-screen Certificate Preview Modal (portaled above canvas, nav & 3D model) */}
            {previewItem && createPortal(
                <div
                    className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setPreviewItem(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${previewItem.title} certificate preview`}
                >
                    <div
                        className="relative bg-white rounded-2xl w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setPreviewItem(null)}
                            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white hover:bg-gray-100 shadow-lg flex items-center justify-center text-gray-800 cursor-pointer border border-gray-200"
                            aria-label="Close preview"
                        >
                            <X className="w-4 h-4" />
                        </button>
                        <iframe
                            src={`${previewItem.certificateUrl}#toolbar=0&navpanes=0&view=Fit`}
                            title={`${previewItem.title} certificate`}
                            className="w-full flex-1 border-0 bg-gray-100"
                        />
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
};

export default Achievements;
