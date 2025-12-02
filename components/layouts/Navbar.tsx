'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const logo = "/images/logo-1.png"

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [facilitiesOpen, setFacilitiesOpen] = useState(false);
    const pathname = usePathname();

    // Navigation links
    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Memberships', href: '/services' },
        { name: 'Contact', href: '/services' },
    ];

    // Facilities dropdown items
    const facilitiesItems = [
        { name: 'Restaurants & Bars', href: '/facilities/restaurants' },
        { name: 'Spa & Wellness', href: '/facilities/spa' },
        { name: 'Adventure Sports', href: '/facilities/sports' },
        { name: 'Accommodations', href: '/facilities/accommodations' },
    ];

    // Handle scroll behavior - show navbar on scroll up, hide on scroll down
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Show navbar when scrolling up, hide when scrolling down
            if (currentScrollY < lastScrollY || currentScrollY < 10) {
                setIsVisible(true);
            } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
                setIsOpen(false); // Close mobile menu when hiding navbar
                setFacilitiesOpen(false); // Close dropdown when hiding navbar
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    // Close facilities dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (facilitiesOpen && !target.closest('.facilities-dropdown')) {
                setFacilitiesOpen(false);
            }
        };

        if (facilitiesOpen) {
            document.addEventListener('click', handleClickOutside);
        }

        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [facilitiesOpen]);

    return (
        <>
            {/* Main Navigation Bar */}
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'
                    }`}
            >
                {/* Transparent navbar with backdrop blur */}
                <div className="bg-transparent backdrop-blur-xl border-b border-white/10">
                    <div className="w-full">
                        <div className="flex items-center justify-between h-24 pl-10">
                            {/* Logo Section - Left edge */}
                            <Link
                                href="/"
                                className="flex items-center gap-3 group transition-all duration-300 ml-4"
                            >
                                <div className="relative w-14 h-14 overflow-hidden">
                                    <Image
                                        src={logo}
                                        alt="Lavita Logo"
                                        fill
                                        className="object-contain group-hover:scale-110 transition-transform duration-300"
                                        priority
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-3xl font-serif font-semibold text-white tracking-wide leading-tight group-hover:text-[#FFC300] transition-colors duration-300">
                                        La vita
                                    </span>
                                    <span className="text-xs font-light text-gray-400 tracking-widest uppercase group-hover:text-[#FFC300] transition-colors duration-300">
                                        Malam Jabba
                                    </span>
                                </div>
                            </Link>

                            {/* Desktop Navigation Links & Button - Right edge */}
                            <div className="hidden md:flex items-center gap-8 mr-4 pr-10">
                                {/* Navigation Links */}
                                <div className="flex items-center gap-8">
                                    {navLinks.map((link) => {
                                        const isActive = pathname === link.href;
                                        return (
                                            <Link
                                                key={link.name}
                                                href={link.href}
                                                className="relative group py-2 text-sm font-medium tracking-wider text-gray-200 hover:text-white transition-colors duration-300"
                                            >
                                                {link.name}
                                                {/* Underline animation from left to right */}
                                                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#FFC300] transition-all duration-300 ease-out ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                                    }`}></span>
                                            </Link>
                                        );
                                    })}

                                    {/* Facilities with Dropdown */}
                                    <div className="relative facilities-dropdown">
                                        <button
                                            onClick={() => setFacilitiesOpen(!facilitiesOpen)}
                                            className="relative group py-2 text-sm font-medium tracking-wider text-gray-200 hover:text-white transition-colors duration-300 flex items-center gap-1"
                                        >
                                            Facilities
                                            {/* Arrow icon */}
                                            <svg
                                                className={`w-4 h-4 transition-transform duration-300 ${facilitiesOpen ? 'rotate-180' : ''
                                                    }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                            {/* Underline animation */}
                                            <span className={`absolute bottom-0 left-0 h-[2px] bg-[#FFC300] transition-all duration-300 ease-out ${pathname.startsWith('/facilities') ? 'w-full' : 'w-0 group-hover:w-full'
                                                }`}></span>
                                        </button>

                                        {/* Dropdown Menu */}
                                        <div
                                            className={`absolute top-full left-0 mt-2 w-56 bg-[#1a1a1a]/95 backdrop-blur-xl border border-[#FFC300]/20 shadow-2xl shadow-black/50 transition-all duration-300 ease-out origin-top ${facilitiesOpen
                                                    ? 'opacity-100 scale-y-100 pointer-events-auto'
                                                    : 'opacity-0 scale-y-95 pointer-events-none'
                                                }`}
                                        >
                                            <div className="py-2">
                                                {facilitiesItems.map((item, index) => (
                                                    <Link
                                                        key={item.name}
                                                        href={item.href}
                                                        onClick={() => setFacilitiesOpen(false)}
                                                        className="group block px-5 py-3 text-sm font-medium text-gray-300 hover:text-white transition-all duration-300 hover:bg-[#FFC300]/5"
                                                        style={{
                                                            transitionDelay: facilitiesOpen ? `${index * 30}ms` : '0ms'
                                                        }}
                                                    >
                                                        <span className="relative inline-block">
                                                            {item.name}
                                                            {/* Underline animation from left to right - matches text width */}
                                                            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFC300] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
                                                        </span>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Member Portal Button - Sharp corners with yellow border */}
                                <Link
                                    href="/member-portal"
                                    className="group relative px-6 py-2.5 text-sm font-semibold tracking-wider text-white border-2 border-[#FFC300] overflow-hidden transition-all duration-400 ease-out hover:text-[#1a1a1a]"
                                >
                                    {/* Background fill on hover */}
                                    <span className="absolute inset-0 bg-[#FFC300] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-400 ease-out"></span>
                                    <span className="relative z-10">Member Portal</span>
                                </Link>
                            </div>

                            {/* Mobile Menu Toggle Button */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center space-y-1.5 focus:outline-none group mr-4 z-50"
                                aria-label="Toggle menu"
                            >
                                <span
                                    className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''
                                        } group-hover:bg-[#FFC300]`}
                                ></span>
                                <span
                                    className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isOpen ? 'opacity-0' : ''
                                        } group-hover:bg-[#FFC300]`}
                                ></span>
                                <span
                                    className={`w-6 h-0.5 bg-white rounded-full transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''
                                        } group-hover:bg-[#FFC300]`}
                                ></span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Slide-in Menu - Appears below navbar */}
            <div
                className={`fixed top-24 left-0 right-0 bottom-0 z-40 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                ></div>

                {/* Sliding Panel */}
                <div
                    className={`absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-[#1a1a1a]/95 backdrop-blur-xl border-l border-[#FFC300]/20 shadow-2xl transform transition-transform duration-500 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}
                >
                    <div className="flex flex-col h-full pt-6 px-6">
                        {/* Mobile Navigation Links */}
                        <div className="flex flex-col space-y-1 mb-8">
                            {navLinks.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="group py-4 text-base font-medium tracking-wide transition-all duration-300"
                                    >
                                        <span className="relative inline-block text-gray-300 group-hover:text-white">
                                            {link.name}
                                            {/* Underline animation */}
                                            <span className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFC300] transition-all duration-300 ease-out origin-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                                }`}></span>
                                        </span>
                                    </Link>
                                );
                            })}

                            {/* Facilities in mobile menu */}
                            <div>
                                <button
                                    onClick={() => setFacilitiesOpen(!facilitiesOpen)}
                                    className="group w-full flex items-center justify-between py-4 text-base font-medium tracking-wide transition-all duration-300"
                                >
                                    <span className="relative inline-block text-gray-300 group-hover:text-white">
                                        Facilities
                                        {/* Underline animation */}
                                        <span className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#FFC300] transition-all duration-300 ease-out origin-left ${pathname.startsWith('/facilities') ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                            }`}></span>
                                    </span>
                                    <svg
                                        className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${facilitiesOpen ? 'rotate-180' : ''
                                            }`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {/* Mobile dropdown items */}
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${facilitiesOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                                        }`}
                                >
                                    <div className="ml-4 mt-1 space-y-1">
                                        {facilitiesItems.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                onClick={() => setIsOpen(false)}
                                                className="group block py-3 text-sm font-medium transition-all duration-200"
                                            >
                                                <span className="relative inline-block text-gray-400 group-hover:text-white">
                                                    {item.name}
                                                    {/* Underline animation */}
                                                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#FFC300] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-left"></span>
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile Member Portal Button */}
                        <Link
                            href="/member-portal"
                            onClick={() => setIsOpen(false)}
                            className="w-full px-6 py-3.5 border-2 border-[#FFC300] text-[#FFC300] hover:bg-[#FFC300] hover:text-[#1a1a1a] font-bold text-base tracking-wide transition-all duration-300 text-center"
                        >
                            Member Portal
                        </Link>

                        {/* Decorative Bottom Element */}
                        <div className="mt-auto pb-8">
                            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FFC300]/30 to-transparent"></div>
                            <p className="text-center text-gray-500 text-xs mt-4 font-light tracking-widest">
                                LUXURY MOUNTAIN EXPERIENCE
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
