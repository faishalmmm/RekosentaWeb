'use client';

import React, { useState } from 'react';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { Mail, MapPin, Phone, MessageSquare, FileText, Briefcase } from 'lucide-react';

export default function ContactPage() {
    const [activeTab, setActiveTab] = useState<'consultancy' | 'quote'>('consultancy');

    return (
        <div className="pb-20">
            <section className="bg-reDark text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
                        <p className="text-xl text-reWhite/80 max-w-2xl mx-auto">
                            Ready to start your project? We'd love to hear from you.
                        </p>
                    </FadeIn>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Contact Info (Left Side) */}
                    <div className="lg:col-span-4">
                        <FadeIn>
                            <h2 className="text-2xl font-bold text-reDark mb-6">Contact Information</h2>
                            <p className="text-reDark/70 mb-8">
                                Whether you have a specific project in mind or just want to explore how we can help, reach out to us.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-reGreen/10 rounded-lg flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5 text-reGreen" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-reDark">Email</h3>
                                        <p className="text-reDark/70">hello@rekosentra.com</p>
                                        <p className="text-reDark/70">partnerships@rekosentra.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-reBlue/10 rounded-lg flex items-center justify-center shrink-0">
                                        <MessageSquare className="w-5 h-5 text-reBlue" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-reDark">WhatsApp</h3>
                                        <p className="text-reDark/70">+62 812 3456 7890</p>
                                        <p className="text-sm text-reDark/50 mt-1">Available Mon-Fri, 9am - 5pm WIB</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-reGold/10 rounded-lg flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5 text-reGold" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-reDark">Office</h3>
                                        <p className="text-reDark/70">
                                            Jl. Example Street No. 123<br />
                                            South Jakarta, 12345<br />
                                            Indonesia
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Contact Forms (Right Side) */}
                    <div className="lg:col-span-8">
                        <FadeIn delay={0.2}>
                            <div className="bg-white rounded-2xl shadow-sm border border-reGrey overflow-hidden">
                                {/* Tabs */}
                                <div className="flex border-b border-reGrey">
                                    <button
                                        onClick={() => setActiveTab('consultancy')}
                                        className={`flex-1 py-4 px-6 text-center font-bold text-sm md:text-base transition-colors flex items-center justify-center gap-2 ${activeTab === 'consultancy'
                                            ? 'bg-reWhite text-reGreen border-b-2 border-reGreen'
                                            : 'bg-reGrey/10 text-reDark/60 hover:bg-reGrey/20'
                                            }`}
                                    >
                                        <Briefcase className="w-4 h-4" />
                                        Request a Consult
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('quote')}
                                        className={`flex-1 py-4 px-6 text-center font-bold text-sm md:text-base transition-colors flex items-center justify-center gap-2 ${activeTab === 'quote'
                                            ? 'bg-reWhite text-reBlue border-b-2 border-reBlue'
                                            : 'bg-reGrey/10 text-reDark/60 hover:bg-reGrey/20'
                                            }`}
                                    >
                                        <FileText className="w-4 h-4" />
                                        Get a Quote
                                    </button>
                                </div>

                                <div className="p-8">
                                    {activeTab === 'consultancy' ? (
                                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                                            <div className="mb-6">
                                                <h3 className="text-xl font-bold text-reDark mb-2">Strategic Consultancy Inquiry</h3>
                                                <p className="text-reDark/60 text-sm">For complex research projects, ethnography, and impact evaluation.</p>
                                            </div>
                                            <form className="space-y-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <label htmlFor="c-firstName" className="block text-sm font-medium text-reDark mb-2">First Name</label>
                                                        <input type="text" id="c-firstName" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reGreen outline-none" placeholder="John" />
                                                    </div>
                                                    <div>
                                                        <label htmlFor="c-lastName" className="block text-sm font-medium text-reDark mb-2">Last Name</label>
                                                        <input type="text" id="c-lastName" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reGreen outline-none" placeholder="Doe" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label htmlFor="c-email" className="block text-sm font-medium text-reDark mb-2">Work Email</label>
                                                    <input type="email" id="c-email" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reGreen outline-none" placeholder="john@company.com" />
                                                </div>
                                                <div>
                                                    <label htmlFor="c-org" className="block text-sm font-medium text-reDark mb-2">Organization / Company</label>
                                                    <input type="text" id="c-org" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reGreen outline-none" placeholder="Company Name" />
                                                </div>
                                                <div>
                                                    <label htmlFor="c-message" className="block text-sm font-medium text-reDark mb-2">Project Details</label>
                                                    <textarea id="c-message" rows={5} className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reGreen outline-none" placeholder="Tell us about your research objectives, target audience, and timeline..."></textarea>
                                                </div>
                                                <Button type="submit" variant="primary" className="w-full bg-reGreen hover:bg-reGreen/90 border-none text-white">
                                                    Request Consultation
                                                </Button>
                                            </form>
                                        </div>
                                    ) : (
                                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                                            <div className="mb-6">
                                                <h3 className="text-xl font-bold text-reDark mb-2">Modular Service Quote</h3>
                                                <p className="text-reDark/60 text-sm">For specific operational needs like transcription, translation, or recruitment.</p>
                                            </div>
                                            <form className="space-y-6">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <label htmlFor="q-name" className="block text-sm font-medium text-reDark mb-2">Full Name</label>
                                                        <input type="text" id="q-name" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none" placeholder="John Doe" />
                                                    </div>
                                                    <div>
                                                        <label htmlFor="q-email" className="block text-sm font-medium text-reDark mb-2">Email Address</label>
                                                        <input type="email" id="q-email" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none" placeholder="john@university.edu" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label htmlFor="q-service" className="block text-sm font-medium text-reDark mb-2">Service Needed</label>
                                                    <select id="q-service" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none">
                                                        <option value="">Select a service...</option>
                                                        <option value="transcription">Transcription (Audio to Text)</option>
                                                        <option value="translation">Translation (Document)</option>
                                                        <option value="recruitment">Participant Recruitment</option>
                                                        <option value="fieldwork">Fieldwork Support / Korlap</option>
                                                    </select>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    <div>
                                                        <label htmlFor="q-volume" className="block text-sm font-medium text-reDark mb-2">Estimated Volume</label>
                                                        <input type="text" id="q-volume" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none" placeholder="e.g. 120 mins audio" />
                                                    </div>
                                                    <div>
                                                        <label htmlFor="q-deadline" className="block text-sm font-medium text-reDark mb-2">Desired Deadline</label>
                                                        <input type="date" id="q-deadline" className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none" />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label htmlFor="q-details" className="block text-sm font-medium text-reDark mb-2">Additional Details</label>
                                                    <textarea id="q-details" rows={3} className="w-full px-4 py-2 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none" placeholder="Any specific requirements..."></textarea>
                                                </div>
                                                <Button type="submit" variant="primary" className="w-full bg-reBlue hover:bg-reBlue/90 border-none text-white">
                                                    Get Quote
                                                </Button>
                                            </form>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                </div>
            </div>
        </div>
    );
}
