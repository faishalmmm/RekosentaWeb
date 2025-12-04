import React from 'react';
import Image from 'next/image';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { Search, MapPin, Users, BookOpen } from 'lucide-react';

export default function GroundedEthnographyPage() {
    return (
        <div className="flex flex-col gap-20 pb-20">
            {/* Hero Section */}
            <section className="relative bg-reDark text-white pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="/images/hero-bg.png"
                        alt="Ethnography Background"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <FadeIn>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Grounded Ethnography</h1>
                        <p className="text-xl text-reWhite/80 max-w-2xl leading-relaxed">
                            Going beyond surface-level data to understand the deep cultural context and human behaviors that drive decision-making.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* What is it? */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <FadeIn>
                        <h2 className="text-3xl font-bold text-reDark mb-6">The "Why" Behind the "What"</h2>
                        <div className="prose prose-lg text-reDark/70">
                            <p className="mb-4">
                                In a world drowning in big data, context is often lost. Grounded Ethnography is our approach to reclaiming that context. It involves immersing ourselves in the lives of the people we study, observing them in their natural environments, and listening to their stories without preconceived notions.
                            </p>
                            <p>
                                Unlike traditional market research that often relies on rigid surveys, grounded ethnography is flexible and iterative. We let the data speak for itself, allowing themes and insights to emerge organically from the field.
                            </p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="bg-reGrey/20 rounded-3xl p-8 border border-reGrey">
                            <h3 className="text-xl font-bold text-reDark mb-4 flex items-center gap-2">
                                <Search className="text-reGreen" />
                                Key Characteristics
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">1</div>
                                    <span className="text-reDark/80"><strong>Immersive:</strong> We spend time in the field, not just in focus group rooms.</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">2</div>
                                    <span className="text-reDark/80"><strong>Contextual:</strong> We observe behavior where it happens—homes, workplaces, streets.</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">3</div>
                                    <span className="text-reDark/80"><strong>Bottom-Up:</strong> Theories are built from observations, not imposed from the top down.</span>
                                </li>
                            </ul>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Our Process */}
            <section className="bg-reGrey/10 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-reDark mb-4">Our Methodology</h2>
                        <p className="text-reDark/70 max-w-2xl mx-auto">
                            How we translate complex human behavior into actionable strategic insights.
                        </p>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FadeIn delay={0.1} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reBlue/10 rounded-xl flex items-center justify-center mb-6 text-reBlue">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">1. Immersion</h3>
                                <p className="text-reDark/70">
                                    We enter the field with an open mind, building rapport and trust with participants to access authentic behaviors and honest opinions.
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.2} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGold/10 rounded-xl flex items-center justify-center mb-6 text-reGold">
                                    <Users size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">2. Observation</h3>
                                <p className="text-reDark/70">
                                    We document not just what people say, but what they do. We look for the gaps between stated preference and actual behavior.
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.3} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGreen/10 rounded-xl flex items-center justify-center mb-6 text-reGreen">
                                    <BookOpen size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">3. Synthesis</h3>
                                <p className="text-reDark/70">
                                    We connect the dots, identifying patterns and cultural codes that explain the "why" and inform strategic direction.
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
                        <h2 className="text-3xl font-bold mb-6">Need Deeper Insights?</h2>
                        <p className="text-reWhite/80 mb-8 max-w-2xl mx-auto">
                            Discover how Grounded Ethnography can reveal the hidden opportunities in your market.
                        </p>
                        <Button variant="primary" size="lg" className="bg-reGreen hover:bg-reGreen/90 border-none text-white">
                            Start a Conversation
                        </Button>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
