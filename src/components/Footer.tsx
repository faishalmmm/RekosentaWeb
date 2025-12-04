
import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-reDark text-reWhite pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-reGreen rounded-lg flex items-center justify-center text-white font-bold text-lg">
                                RE
                            </div>
                            <span className="font-bold text-xl tracking-tight">Rekosentra</span>
                        </div>
                        <p className="text-reWhite/70 text-sm leading-relaxed">
                            Contextual Intelligence for Indonesia. Humanizing data through grounded ethnography and social sustainability.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-reGold">Company</h4>
                        <ul className="space-y-2 text-sm text-reWhite/70">
                            <li><Link href="/about" className="hover:text-reGreen transition-colors">About Us</Link></li>
                            <li><Link href="/services" className="hover:text-reGreen transition-colors">Services</Link></li>
                            <li><Link href="/contact" className="hover:text-reGreen transition-colors">Contact</Link></li>
                            <li><Link href="/privacy" className="hover:text-reGreen transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-reGold">Services</h4>
                        <ul className="space-y-2 text-sm text-reWhite/70">
                            <li>Strategic Consultancy</li>
                            <li>Grounded Ethnography</li>
                            <li>Social Impact Evaluation</li>
                            <li>Field Research Support</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-lg mb-4 text-reGold">Contact</h4>
                        <ul className="space-y-4 text-sm text-reWhite/70">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-reGreen shrink-0" />
                                <span>Jakarta, Indonesia</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-reGreen shrink-0" />
                                <a href="mailto:hello@rekosentra.com" className="hover:text-reWhite transition-colors">hello@rekosentra.com</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-reGreen shrink-0" />
                                <a href="tel:+6281234567890" className="hover:text-reWhite transition-colors">+62 812 3456 7890</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-reWhite/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-reWhite/50">
                    <p>&copy; {new Date().getFullYear()} Rekosentra Research & Consultancy. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-reWhite transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-reWhite transition-colors">Instagram</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
