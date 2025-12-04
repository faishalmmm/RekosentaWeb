'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';
import { Linkedin } from 'lucide-react';

export const AboutContent = () => {
    const { t } = useLanguage();

    return (
        <div className="pb-20">
            {/* Hero */}
            <section className="bg-reWhite pt-20 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold text-reDark mb-6">{t.about.hero.title}</h1>
                        <p className="text-xl text-reDark/70 max-w-3xl mx-auto leading-relaxed">
                            {t.about.hero.description}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Our Story */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
                <FadeIn>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="relative h-[400px] bg-reGrey rounded-2xl overflow-hidden shadow-lg">
                            <Image
                                src="/images/about-hero.png"
                                alt="Fieldwork notebook on a table with rice terrace background"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-reDark mb-6">{t.about.story.title}</h2>
                            <div className="space-y-4 text-reDark/80 leading-relaxed">
                                <p dangerouslySetInnerHTML={{ __html: t.about.story.p1 }} />
                                <p dangerouslySetInnerHTML={{ __html: t.about.story.p2 }} />
                                <p dangerouslySetInnerHTML={{ __html: t.about.story.p3 }} />
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </section>

            {/* Our Philosophy */}
            <section className="bg-reDark text-white py-20 mb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <h2 className="text-3xl font-bold mb-4">{t.about.philosophy.title}</h2>
                            <p className="text-reWhite/70 max-w-2xl mx-auto">
                                {t.about.philosophy.subtitle}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-reGreen mb-4">{t.about.philosophy.contextualTitle}</h3>
                                <p className="text-reWhite/80">
                                    {t.about.philosophy.contextualDesc}
                                </p>
                            </div>
                            <div className="p-6 border-l border-r border-reWhite/10">
                                <h3 className="text-xl font-bold text-reBlue mb-4">{t.about.philosophy.humanistTitle}</h3>
                                <p className="text-reWhite/80">
                                    {t.about.philosophy.humanistDesc}
                                </p>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-reGold mb-4">{t.about.philosophy.sustainableTitle}</h3>
                                <p className="text-reWhite/80">
                                    {t.about.philosophy.sustainableDesc}
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Compliance & Standards */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
                <FadeIn>
                    <div className="bg-reGrey/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
                        <div className="flex-1">
                            <h2 className="text-3xl font-bold text-reDark mb-6">{t.about.compliance.title}</h2>
                            <p className="text-reDark/80 mb-6 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.compliance.description }} />
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-reDark/80">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs">✓</div>
                                    <span>{t.about.compliance.pii}</span>
                                </li>
                                <li className="flex items-center gap-3 text-reDark/80">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs">✓</div>
                                    <span>{t.about.compliance.consent}</span>
                                </li>
                                <li className="flex items-center gap-3 text-reDark/80">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs">✓</div>
                                    <span>{t.about.compliance.governance}</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <div className="relative w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-reWhite">
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-reBlue mb-2">100%</div>
                                    <div className="text-reDark/60 font-medium">{t.about.compliance.compliantText}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </section>

            {/* Team Teaser */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <FadeIn>
                    <h2 className="text-3xl font-bold text-reDark mb-12">{t.about.team.title}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                        {/* Team Member 1 - Nissa (Left) */}
                        <div className="bg-white p-6 rounded-xl border border-reGrey hover:shadow-md transition-shadow">
                            <div className="relative w-32 h-32 mx-auto mb-4 bg-gradient-to-b from-reGrey/10 to-reGrey/30 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                <Image
                                    src="/images/team/team-1.png"
                                    alt="Nissa Vidyanita"
                                    fill
                                    className="object-cover object-[55%_0]"
                                />
                            </div>
                            <a
                                href="https://www.linkedin.com/in/nissa-vidyanita-001a51207/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-reGreen transition-colors group"
                            >
                                <h3 className="font-bold text-lg text-reDark group-hover:text-reGreen transition-colors">Nissa Vidyanita, S.Sos., MA</h3>
                                <Linkedin className="w-4 h-4 text-reDark/40 group-hover:text-reGreen transition-colors" />
                            </a>
                            <p className="text-reGreen font-medium text-sm mb-2">{t.about.team.nissaRole}</p>
                            <p className="text-reDark/60 text-sm">{t.about.team.nissaDesc}</p>
                        </div>
                        {/* Team Member 2 - David (Middle) */}
                        <div className="bg-white p-6 rounded-xl border border-reGrey hover:shadow-md transition-shadow">
                            <div className="relative w-32 h-32 mx-auto mb-4 bg-gradient-to-b from-reGrey/10 to-reGrey/30 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                <Image
                                    src="/images/team/team-2.png"
                                    alt="David Nathan Irvan Alexander"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                            <a
                                href="https://www.linkedin.com/in/nathanirvana/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-reBlue transition-colors group"
                            >
                                <h3 className="font-bold text-lg text-reDark group-hover:text-reBlue transition-colors">David Nathan I.A., S.Ant.</h3>
                                <Linkedin className="w-4 h-4 text-reDark/40 group-hover:text-reBlue transition-colors" />
                            </a>
                            <p className="text-reBlue font-medium text-sm mb-2">{t.about.team.davidRole}</p>
                            <p className="text-reDark/60 text-sm">{t.about.team.davidDesc}</p>
                        </div>
                        {/* Team Member 3 - Faishal (Right) */}
                        <div className="bg-white p-6 rounded-xl border border-reGrey hover:shadow-md transition-shadow">
                            <div className="relative w-32 h-32 mx-auto mb-4 bg-gradient-to-b from-reGrey/10 to-reGrey/30 rounded-full overflow-hidden border-2 border-white shadow-sm">
                                <Image
                                    src="/images/team/team-3.png"
                                    alt="Faishal Muhammad Shiddiq"
                                    fill
                                    className="object-cover object-top"
                                />
                            </div>
                            <a
                                href="https://www.linkedin.com/in/faishalms/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 hover:text-reGold transition-colors group"
                            >
                                <h3 className="font-bold text-lg text-reDark group-hover:text-reGold transition-colors">Faishal M. Shiddiq, S.Ant.</h3>
                                <Linkedin className="w-4 h-4 text-reDark/40 group-hover:text-reGold transition-colors" />
                            </a>
                            <p className="text-reGold font-medium text-sm mb-2">{t.about.team.faishalRole}</p>
                            <p className="text-reDark/60 text-sm">{t.about.team.faishalDesc}</p>
                        </div>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
};
