'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { Globe, Zap, HeartHandshake, Users, FileText, Mic } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function ServicesContent() {
    const { t } = useLanguage();

    return (
        <div className="pb-20">
            {/* Header */}
            <section className="relative bg-reDark text-white py-20 overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-20">
                    <Image
                        src="/images/services-abstract.png"
                        alt="Abstract strategic consulting visualization"
                        fill
                        className="object-cover object-center"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.servicesPage.title}</h1>
                        <p className="text-xl text-reWhite/80 max-w-3xl">
                            {t.servicesPage.subtitle}
                        </p>
                    </FadeIn>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 flex flex-col gap-20">

                {/* Consultancy Stream */}
                <section id="consultancy">
                    <FadeIn>
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-reGreen rounded-lg flex items-center justify-center">
                                <Globe className="text-white w-6 h-6" />
                            </div>
                            <h2 className="text-3xl font-bold text-reDark">{t.servicesPage.consultancy.title}</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Service 1 */}
                            <div className="bg-reWhite rounded-2xl border border-reGrey hover:border-reGreen transition-all shadow-sm hover:shadow-md overflow-hidden flex flex-col">
                                <div className="relative h-48 w-full">
                                    <Image
                                        src="/images/service-ethnography.png"
                                        alt="Grounded Ethnography"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-reDark mb-4">{t.servicesPage.consultancy.ethnography.title}</h3>
                                    <p className="text-reDark/70 mb-6 flex-grow">
                                        {t.servicesPage.consultancy.ethnography.desc}
                                    </p>
                                    <ul className="space-y-2 mb-8 text-sm text-reDark/80">
                                        {t.servicesPage.consultancy.ethnography.points.map((point, index) => (
                                            <li key={index} className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> {point}</li>
                                        ))}
                                    </ul>
                                    <Button variant="outline" size="sm" className="w-full mt-auto" href="/grounded-ethnography">{t.servicesPage.consultancy.learnMore}</Button>
                                </div>
                            </div>

                            {/* Service 2 */}
                            <div className="bg-reWhite rounded-2xl border border-reGrey hover:border-reGreen transition-all shadow-sm hover:shadow-md overflow-hidden flex flex-col">
                                <div className="relative h-48 w-full bg-reGold/20 flex items-center justify-center">
                                    <Zap className="w-16 h-16 text-reGold" />
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="flex items-center gap-2 mb-4">
                                        <h3 className="text-xl font-bold text-reDark">{t.servicesPage.consultancy.sprints.title}</h3>
                                        <span className="bg-reGold/20 text-reDark text-xs px-2 py-1 rounded-full font-bold">{t.servicesPage.consultancy.sprints.tag}</span>
                                    </div>
                                    <p className="text-reDark/70 mb-6 flex-grow">
                                        {t.servicesPage.consultancy.sprints.desc}
                                    </p>
                                    <ul className="space-y-2 mb-8 text-sm text-reDark/80">
                                        {t.servicesPage.consultancy.sprints.points.map((point, index) => (
                                            <li key={index} className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> {point}</li>
                                        ))}
                                    </ul>
                                    <Button variant="outline" size="sm" className="w-full mt-auto" href="/rapid-sprints">{t.servicesPage.consultancy.learnMore}</Button>
                                </div>
                            </div>

                            {/* Service 3 */}
                            <div className="bg-reWhite rounded-2xl border border-reGrey hover:border-reGreen transition-all shadow-sm hover:shadow-md overflow-hidden flex flex-col">
                                <div className="relative h-48 w-full">
                                    <Image
                                        src="/images/service-impact.png"
                                        alt="Social Impact Evaluation"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <h3 className="text-xl font-bold text-reDark mb-4">{t.servicesPage.consultancy.impact.title}</h3>
                                    <p className="text-reDark/70 mb-6 flex-grow">
                                        {t.servicesPage.consultancy.impact.desc}
                                    </p>
                                    <ul className="space-y-2 mb-8 text-sm text-reDark/80">
                                        {t.servicesPage.consultancy.impact.points.map((point, index) => (
                                            <li key={index} className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> {point}</li>
                                        ))}
                                    </ul>
                                    <Button variant="outline" size="sm" className="w-full mt-auto" href="/social-impact-evaluation">{t.servicesPage.consultancy.learnMore}</Button>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </section>

                {/* Research Support Stream */}
                <section id="operations" className="bg-reGrey/10 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16 rounded-3xl">
                    <FadeIn>
                        <div className="max-w-7xl mx-auto">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-reBlue rounded-lg flex items-center justify-center">
                                    <Users className="text-white w-6 h-6" />
                                </div>
                                <h2 className="text-3xl font-bold text-reDark">{t.servicesPage.ops.title}</h2>
                            </div>
                            <p className="text-lg text-reDark/70 mb-10 max-w-3xl">
                                {t.servicesPage.ops.desc}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                                    <Users className="w-8 h-8 text-reBlue shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-reDark mb-2">{t.servicesPage.ops.recruitment.title}</h4>
                                        <p className="text-sm text-reDark/70">{t.servicesPage.ops.recruitment.desc}</p>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                                    <Mic className="w-8 h-8 text-reBlue shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-reDark mb-2">{t.servicesPage.ops.fieldwork.title}</h4>
                                        <p className="text-sm text-reDark/70">{t.servicesPage.ops.fieldwork.desc}</p>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                                    <FileText className="w-8 h-8 text-reBlue shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-reDark mb-2">{t.servicesPage.ops.transcription.title}</h4>
                                        <p className="text-sm text-reDark/70">{t.servicesPage.ops.transcription.desc}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Pricing Table */}
                            <div className="mt-12 bg-white rounded-2xl shadow-sm overflow-hidden border border-reGrey">
                                <div className="bg-reBlue/10 px-6 py-4 border-b border-reBlue/20">
                                    <h3 className="font-bold text-reDark text-lg">{t.servicesPage.ops.rates.title}</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-reGrey/20 text-reDark font-bold">
                                            <tr>
                                                {t.servicesPage.ops.rates.headers.map((header, index) => (
                                                    <th key={index} className="px-6 py-4">{header}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-reGrey">
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">{t.servicesPage.ops.rates.items.transcription.service}</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.transcription.unit}</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 5,000</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.transcription.notes}</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">{t.servicesPage.ops.rates.items.translation.service}</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.translation.unit}</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 150,000</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.translation.notes}</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">{t.servicesPage.ops.rates.items.recruitment.service}</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.recruitment.unit}</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 500,000</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.recruitment.notes}</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">{t.servicesPage.ops.rates.items.assistant.service}</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.assistant.unit}</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 1,500,000</td>
                                                <td className="px-6 py-4 text-reDark/70">{t.servicesPage.ops.rates.items.assistant.notes}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="bg-reGrey/10 px-6 py-4 text-xs text-reDark/60 text-center">
                                    {t.servicesPage.ops.rates.disclaimer}
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </section>

                {/* CTA */}
                <section className="text-center bg-reGold/10 rounded-3xl p-12 border border-reGold/20">
                    <FadeIn>
                        <h2 className="text-2xl md:text-3xl font-bold text-reDark mb-4">{t.servicesPage.cta.title}</h2>
                        <p className="text-reDark/70 mb-8 max-w-2xl mx-auto">
                            {t.servicesPage.cta.desc}
                        </p>
                        <Button variant="primary">{t.servicesPage.cta.button}</Button>
                    </FadeIn>
                </section>

            </div>
        </div>
    );
}
