'use client';

import React from 'react';
import Image from 'next/image';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { Search, MapPin, Users, BookOpen } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function GroundedEthnographyPage() {
    const { t } = useLanguage();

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
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">{t.groundedEthnography.hero.title}</h1>
                        <p className="text-xl text-reWhite/80 max-w-2xl leading-relaxed">
                            {t.groundedEthnography.hero.desc}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* What is it? */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <FadeIn>
                        <h2 className="text-3xl font-bold text-reDark mb-6">{t.groundedEthnography.intro.title}</h2>
                        <div className="prose prose-lg text-reDark/70">
                            <p className="mb-4">
                                {t.groundedEthnography.intro.p1}
                            </p>
                            <p>
                                {t.groundedEthnography.intro.p2}
                            </p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="bg-reGrey/20 rounded-3xl p-8 border border-reGrey">
                            <h3 className="text-xl font-bold text-reDark mb-4 flex items-center gap-2">
                                <Search className="text-reGreen" />
                                {t.groundedEthnography.intro.characteristics.title}
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">1</div>
                                    <span className="text-reDark/80" dangerouslySetInnerHTML={{ __html: t.groundedEthnography.intro.characteristics.points.immersive }}></span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">2</div>
                                    <span className="text-reDark/80" dangerouslySetInnerHTML={{ __html: t.groundedEthnography.intro.characteristics.points.contextual }}></span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">3</div>
                                    <span className="text-reDark/80" dangerouslySetInnerHTML={{ __html: t.groundedEthnography.intro.characteristics.points.bottomUp }}></span>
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
                        <h2 className="text-3xl font-bold text-reDark mb-4">{t.groundedEthnography.process.title}</h2>
                        <p className="text-reDark/70 max-w-2xl mx-auto">
                            {t.groundedEthnography.process.desc}
                        </p>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FadeIn delay={0.1} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reBlue/10 rounded-xl flex items-center justify-center mb-6 text-reBlue">
                                    <MapPin size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">{t.groundedEthnography.process.steps.immersion.title}</h3>
                                <p className="text-reDark/70">
                                    {t.groundedEthnography.process.steps.immersion.desc}
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.2} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGold/10 rounded-xl flex items-center justify-center mb-6 text-reGold">
                                    <Users size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">{t.groundedEthnography.process.steps.observation.title}</h3>
                                <p className="text-reDark/70">
                                    {t.groundedEthnography.process.steps.observation.desc}
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.3} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGreen/10 rounded-xl flex items-center justify-center mb-6 text-reGreen">
                                    <BookOpen size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">{t.groundedEthnography.process.steps.synthesis.title}</h3>
                                <p className="text-reDark/70">
                                    {t.groundedEthnography.process.steps.synthesis.desc}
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
                        <h2 className="text-3xl font-bold mb-6">{t.groundedEthnography.cta.title}</h2>
                        <p className="text-reWhite/80 mb-8 max-w-2xl mx-auto">
                            {t.groundedEthnography.cta.desc}
                        </p>
                        <Button variant="primary" size="lg" className="bg-reGreen hover:bg-reGreen/90 border-none text-white">
                            {t.groundedEthnography.cta.button}
                        </Button>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
