'use client';

import React from 'react';
import Image from 'next/image';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { Users, Map, FileText, Languages } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ResearchOperationsPage() {
    const { t } = useLanguage();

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
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">{t.researchOps.hero.title}</h1>
                        <p className="text-xl text-reWhite/80 max-w-2xl leading-relaxed">
                            {t.researchOps.hero.desc}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* What is it? */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <FadeIn>
                        <h2 className="text-3xl font-bold text-reDark mb-6">{t.researchOps.intro.title}</h2>
                        <div className="prose prose-lg text-reDark/70">
                            <p className="mb-4">
                                {t.researchOps.intro.p1}
                            </p>
                            <p>
                                {t.researchOps.intro.p2}
                            </p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="bg-reGrey/20 rounded-3xl p-8 border border-reGrey">
                            <h3 className="text-xl font-bold text-reDark mb-4 flex items-center gap-2">
                                <Map className="text-reGreen" />
                                {t.researchOps.intro.why.title}
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">1</div>
                                    <span className="text-reDark/80" dangerouslySetInnerHTML={{ __html: t.researchOps.intro.why.points.access }}></span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">2</div>
                                    <span className="text-reDark/80" dangerouslySetInnerHTML={{ __html: t.researchOps.intro.why.points.compliance }}></span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs shrink-0">3</div>
                                    <span className="text-reDark/80" dangerouslySetInnerHTML={{ __html: t.researchOps.intro.why.points.quality }}></span>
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
                        <h2 className="text-3xl font-bold text-reDark mb-4">{t.researchOps.services.title}</h2>
                        <p className="text-reDark/70 max-w-2xl mx-auto">
                            {t.researchOps.services.desc}
                        </p>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FadeIn delay={0.1} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reBlue/10 rounded-xl flex items-center justify-center mb-6 text-reBlue">
                                    <Users size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">{t.researchOps.services.recruitment.title}</h3>
                                <p className="text-reDark/70">
                                    {t.researchOps.services.recruitment.desc}
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.2} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGold/10 rounded-xl flex items-center justify-center mb-6 text-reGold">
                                    <Languages size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">{t.researchOps.services.translation.title}</h3>
                                <p className="text-reDark/70">
                                    {t.researchOps.services.translation.desc}
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.3} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGreen/10 rounded-xl flex items-center justify-center mb-6 text-reGreen">
                                    <FileText size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">{t.researchOps.services.permits.title}</h3>
                                <p className="text-reDark/70">
                                    {t.researchOps.services.permits.desc}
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
                        <h2 className="text-3xl font-bold mb-6">{t.researchOps.cta.title}</h2>
                        <p className="text-reWhite/80 mb-8 max-w-2xl mx-auto">
                            {t.researchOps.cta.desc}
                        </p>
                        <Button variant="primary" size="lg" className="bg-reGreen hover:bg-reGreen/90 border-none text-white">
                            {t.researchOps.cta.button}
                        </Button>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
