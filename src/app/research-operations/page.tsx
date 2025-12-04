import React from 'react';
import Image from 'next/image';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { Users, Map, FileText, Languages } from 'lucide-react';

export default function ResearchOperationsPage() {
    return (
        <div className="flex flex-col gap-20 pb-20">
            {/* Hero Section */}
            <section className="relative bg-reDark text-white pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="/images/hero-bg.png"
                        alt="Research Operations Background"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <FadeIn>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Research Operations</h1>
                        <p className="text-xl text-reWhite/80 max-w-2xl leading-relaxed">
                            The logistical backbone of successful fieldwork. We handle the complexities of on-the-ground operations so you can focus on the insights.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* What is it? */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <FadeIn>
                        <h2 className="text-3xl font-bold text-reDark mb-6">Seamless Execution in Indonesia</h2>
                        <div className="prose prose-lg text-reDark/70">
                            <p className="mb-4">
                                Conducting research in Indonesia's diverse and archipelagic landscape presents unique challenges. From navigating local bureaucracy to reaching remote communities, successful fieldwork requires deep local knowledge and robust logistical support.
                            </p>
                            <p>
                                Rekosentra acts as your trusted local partner. We manage every operational detail—from participant recruitment and permit acquisition to travel logistics and data management—ensuring your project runs smoothly, ethically, and on schedule.
                            </p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="bg-reGrey/20 rounded-3xl p-8 border border-reGrey">
                            <h3 className="text-xl font-bold text-reDark mb-4 flex items-center gap-2">
                                <Map className="text-reGreen" />
                                Why Partner with Us?
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">1</div>
                                    <span className="text-reDark/80"><strong>Local Access:</strong> Deep networks across urban centers and rural villages.</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">2</div>
                                    <span className="text-reDark/80"><strong>Compliance:</strong> Navigating permits and ethical clearance with ease.</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">3</div>
                                    <span className="text-reDark/80"><strong>Quality Control:</strong> Rigorous data checks and standardized protocols.</span>
                                </li>
                            </ul>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Services Grid */}
            <section className="bg-reGrey/10 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-reDark mb-4">Operational Support Services</h2>
                        <p className="text-reDark/70 max-w-2xl mx-auto">
                            Comprehensive field support tailored to your project's needs.
                        </p>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FadeIn delay={0.1} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reBlue/10 rounded-xl flex items-center justify-center mb-6 text-reBlue">
                                    <Users size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">Recruitment & Fixer</h3>
                                <p className="text-reDark/70">
                                    Finding the right participants and local guides. We handle screening, scheduling, and on-site coordination.
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.2} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGold/10 rounded-xl flex items-center justify-center mb-6 text-reGold">
                                    <Languages size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">Translation & Transcribing</h3>
                                <p className="text-reDark/70">
                                    Accurate, culturally nuanced translation and transcription services for interviews, FGDs, and documents.
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.3} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGreen/10 rounded-xl flex items-center justify-center mb-6 text-reGreen">
                                    <FileText size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">Permits & Logistics</h3>
                                <p className="text-reDark/70">
                                    Managing research permits, travel arrangements, accommodation, and equipment rentals.
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <FadeIn>
                    <div className="bg-reDark rounded-3xl p-12 text-white">
                        <h2 className="text-3xl font-bold mb-6">Simplify Your Fieldwork</h2>
                        <p className="text-reWhite/80 mb-8 max-w-2xl mx-auto">
                            Let us handle the logistics so you can focus on the research.
                        </p>
                        <Button variant="primary" size="lg" className="bg-reGreen hover:bg-reGreen/90 border-none text-white">
                            Get Operational Support
                        </Button>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
