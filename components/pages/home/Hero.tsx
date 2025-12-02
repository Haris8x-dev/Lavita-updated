'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const Hero = () => {
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

    const videos = [
        '/videos/hero/video-1.mp4',
        '/videos/hero/video-2.mp4'
    ];

    useEffect(() => {
        // Ensure first video plays on mount
        if (videoRefs.current[0]) {
            videoRefs.current[0].play().catch(err => console.log('Video play error:', err));
        }

        // Set up video transition interval - every 8 seconds
        const interval = setInterval(() => {
            handleVideoTransition();
        }, 8000);

        return () => clearInterval(interval);
    }, []);

    const handleVideoTransition = () => {
        setIsTransitioning(true);

        const nextIndex = (currentVideoIndex + 1) % videos.length;

        // Start playing the next video before the transition
        if (videoRefs.current[nextIndex]) {
            videoRefs.current[nextIndex]!.currentTime = 0;
            videoRefs.current[nextIndex]!.play().catch(err => console.log('Video play error:', err));
        }

        // After fade animation completes, update the current video
        setTimeout(() => {
            setCurrentVideoIndex(nextIndex);
            setIsTransitioning(false);
        }, 1000); // Match this with CSS transition duration
    };

    const handleVideoEnded = (index: number) => {
        // When a video ends naturally, transition to the next one
        if (index === currentVideoIndex) {
            handleVideoTransition();
        }
    };

    return (
        <section className="relative w-full h-screen overflow-hidden">
            {/* Video Backgrounds with Smooth Fade Transition */}
            <div className="absolute inset-0">
                {videos.map((video, index) => (
                    <video
                        key={video}
                        ref={el => { videoRefs.current[index] = el; }}
                        className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentVideoIndex
                            ? 'opacity-100 z-10'
                            : isTransitioning && index === (currentVideoIndex + 1) % videos.length
                                ? 'opacity-100 z-20'
                                : 'opacity-0 z-0'
                            }`}
                        muted
                        playsInline
                        preload="auto"
                        onEnded={() => handleVideoEnded(index)}
                    >
                        <source src={video} type="video/mp4" />
                    </video>
                ))}
            </div>

            {/* Vignette Overlay - Dark edges for cinematic effect */}
            <div className="absolute inset-0 z-30 pointer-events-none">
                {/* Radial vignette on video */}
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.7) 100%)'
                    }}
                />
            </div>

            {/* Left-side Vignette for Text Area */}
            <div className="absolute left-0 top-0 bottom-0 w-1/2 z-30 pointer-events-none">
                <div
                    className="absolute inset-0"
                    style={{
                        background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, transparent 100%)'
                    }}
                />
            </div>

            {/* Content Container */}
            <div className="relative z-40 h-full flex items-center pl-30">
                <div className="w-full">
                    <div className="max-w-3xl">
                        {/* Subtitle with fade-in animation */}
                        <div className="overflow-hidden mb-4">
                            <p
                                className="text-[#FFC300] text-sm md:text-base italic font-medium tracking-[0.3em] uppercase animate-fade-slide-up"
                                style={{
                                    animation: 'fadeSlideUp 1s ease-out 0.2s both',
                                    fontFamily: 'var(--font-luxury-body)'
                                }}
                            >
                                Welcome to Paradise
                            </p>
                        </div>

                        {/* Main Title with staggered animation */}
                        <div className="overflow-hidden mb-6">
                            <h1
                                className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight italic"
                                style={{
                                    animation: 'fadeSlideUp 1s ease-out 0.4s both',
                                    fontFamily: 'var(--font-luxury-display)'
                                }}
                            >
                                Experience Luxury
                                <br />
                                <span className='italic'>In The</span> <span className="text-[#FFC300] span1">Mountains</span>
                            </h1>
                        </div>

                        {/* Description with fade-in animation */}
                        <div className="overflow-hidden mb-10">
                            <p
                                className="text-gray-200 text-base md:text-lg lg:text-xl font-light leading-relaxed max-w-2xl"
                                style={{
                                    animation: 'fadeSlideUp 1s ease-out 0.6s both',
                                    fontFamily: 'var(--font-luxury-body)'
                                }}
                            >
                                Discover the perfect blend of adventure and elegance at Malam Jabba.
                                Where breathtaking mountain views meet world-class hospitality.
                            </p>
                        </div>

                        {/* Call-to-Action Button with sophisticated hover effect */}
                        <div
                            className="flex gap-4 flex-wrap"
                            style={{
                                animation: 'fadeSlideUp 1s ease-out 0.8s both'
                            }}
                        >
                            <Link
                                href="/explore"
                                className="group relative px-10 py-4 bg-[#FFC300] text-[#1a1a1a] font-bold text-sm md:text-base tracking-wider uppercase overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#FFC300]/30"
                            >
                                {/* Animated shimmer effect */}
                                <span
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                                />
                                <span className="relative z-10 flex items-center gap-2">
                                    Explore Now
                                    <svg
                                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </span>
                            </Link>

                            <Link
                                href="/memberships"
                                className="group relative px-10 py-4 border-2 border-white text-white font-semibold text-sm md:text-base tracking-wider uppercase overflow-hidden transition-all duration-500 hover:border-[#FFC300]"
                            >
                                {/* Background fill on hover */}
                                <span className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                                <span className="relative z-10 group-hover:text-[#1a1a1a] transition-colors duration-500">
                                    View Memberships
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Progress Indicators */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40 flex gap-3">
                {videos.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            setIsTransitioning(true);
                            setTimeout(() => {
                                setCurrentVideoIndex(index);
                                setIsTransitioning(false);
                                if (videoRefs.current[index]) {
                                    videoRefs.current[index]!.currentTime = 0;
                                    videoRefs.current[index]!.play();
                                }
                            }, 500);
                        }}
                        className={`h-1 transition-all duration-500 ${index === currentVideoIndex
                            ? 'w-16 bg-[#FFC300] shadow-lg shadow-[#FFC300]/50'
                            : 'w-10 bg-white/40 hover:bg-white/60'
                            }`}
                        aria-label={`Go to video ${index + 1}`}
                    />
                ))}
            </div>

            {/* Scroll Indicator with smooth bounce animation */}
            <div
                className="absolute bottom-8 right-8 md:right-16 z-40 flex flex-col items-center gap-2"
                style={{
                    animation: 'fadeSlideUp 1s ease-out 1s both'
                }}
            >
                <span className="text-white/80 text-xs tracking-widest uppercase font-light">Scroll</span>
                <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
                    <div
                        className="w-1.5 h-1.5 bg-[#FFC300] rounded-full animate-bounce"
                        style={{
                            animationDuration: '2s'
                        }}
                    />
                </div>
            </div>

            {/* Custom Keyframe Animations */}
            <style jsx>{`
                @keyframes fadeSlideUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
