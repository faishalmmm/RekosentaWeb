
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { useLanguage } from '@/context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { t } = useLanguage();

    // Handle scroll effect for additional styling if needed (e.g., shrinking)
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t.nav.home, href: '/' },
        { name: t.nav.services, href: '/services' },
        { name: t.nav.insights, href: '/insights' },
        { name: t.nav.about, href: '/about' },
        { name: t.nav.contact, href: '/contact' },
    ];

    return (
        <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-300 ${isOpen ? 'rounded-3xl' : 'rounded-full'} bg-reWhite/80 backdrop-blur-md border border-white/20 shadow-lg`}>
            <div className="px-6 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                            <div className="relative w-8 h-8">
                                <Image
                                    src="/images/logo.png"
                                    alt="Rekosentra Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-bold text-xl text-reDark tracking-tight">Rekosentra</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="px-4 py-2 text-sm font-medium text-reDark/70 hover:text-reGreen hover:bg-reGreen/5 rounded-full transition-all"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="ml-2 flex items-center gap-3">
                            <LanguageToggle />
                            <Button variant="primary" size="sm" className="rounded-full px-6">
                                {t.nav.getStarted}
                            </Button>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <LanguageToggle />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-reDark hover:text-reGreen focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mt-4 pb-2' : 'max-h-0 opacity-0'}`}>
                    <div className="flex flex-col space-y-2 border-t border-reGrey/20 pt-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block px-4 py-3 rounded-xl text-base font-medium text-reDark/80 hover:text-reGreen hover:bg-reGreen/5 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-2 px-2">
                            <Button variant="primary" className="w-full rounded-xl">
                                {t.nav.getStarted}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

