
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';

export const metadata = {
    title: 'About Us | Rekosentra Research & Consultancy',
    description: 'We are a boutique research agency bridging the gap between academic rigor and business speed.',
};

export default function AboutPage() {
    return (
        <div className="pb-20">
            {/* Hero */}
            <section className="bg-reWhite pt-20 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold text-reDark mb-6">About Rekosentra</h1>
                        <p className="text-xl text-reDark/70 max-w-3xl mx-auto leading-relaxed">
                            We are an independent research institute grounded in applied ethnography and social sustainability. We exist to solve the "Contextual Deficit" in modern data analysis.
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
                            <h2 className="text-3xl font-bold text-reDark mb-6">Why We Started</h2>
                            <div className="space-y-4 text-reDark/80 leading-relaxed">
                                <p>
                                    The global market research industry is shifting. Big data can tell you <strong>what</strong> is happening, but it often fails to explain <strong>why</strong>.
                                </p>
                                <p>
                                    In Indonesia, a diverse archipelago of 275 million people, context is everything. Standardized surveys often miss the nuances of local culture, religious values, and community dynamics that drive behavior.
                                </p>
                                <p>
                                    Rekosentra was built to fill this gap. We combine the rigor of academic anthropology with the agility of modern business consulting. We don't just deliver data; we deliver <em>Thick Data</em>—rich, contextual insights that empower you to make better decisions.
                                </p>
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
                            <h2 className="text-3xl font-bold mb-4">Our Philosophy</h2>
                            <p className="text-reWhite/70 max-w-2xl mx-auto">
                                Grounded in the belief that human stories are the most powerful data points.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-reGreen mb-4">Contextual</h3>
                                <p className="text-reWhite/80">
                                    We believe data without context is noise. We always look at the bigger picture—cultural, social, and economic.
                                </p>
                            </div>
                            <div className="p-6 border-l border-r border-reWhite/10">
                                <h3 className="text-xl font-bold text-reBlue mb-4">Humanist</h3>
                                <p className="text-reWhite/80">
                                    We treat participants as partners, not subjects. Our approach is empathetic, ethical, and respectful.
                                </p>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-reGold mb-4">Sustainable</h3>
                                <p className="text-reWhite/80">
                                    We advocate for social sustainability. Our insights help build products and programs that last.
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
                            <h2 className="text-3xl font-bold text-reDark mb-6">Uncompromising Standards</h2>
                            <p className="text-reDark/80 mb-6 leading-relaxed">
                                In an era of data privacy concerns, we stand firm on ethical compliance. We are fully compliant with <strong>UU PDP (Indonesian Personal Data Protection Law)</strong> and adhere to strict ethical clearance protocols for all our fieldwork.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 text-reDark/80">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs">✓</div>
                                    <span>Strict PII (Personally Identifiable Information) Protection</span>
                                </li>
                                <li className="flex items-center gap-3 text-reDark/80">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs">✓</div>
                                    <span>Informed Consent for every participant</span>
                                </li>
                                <li className="flex items-center gap-3 text-reDark/80">
                                    <div className="w-6 h-6 rounded-full bg-reGreen/20 flex items-center justify-center text-reGreen font-bold text-xs">✓</div>
                                    <span>Transparent Data Governance</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <div className="relative w-64 h-64 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-reWhite">
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-reBlue mb-2">100%</div>
                                    <div className="text-reDark/60 font-medium">Compliant</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </section>

            {/* Team Teaser */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <FadeIn>
                    <h2 className="text-3xl font-bold text-reDark mb-12">Meet the Team</h2>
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
                            <h3 className="font-bold text-lg text-reDark">Nissa Vidyanita, S.Sos., MA</h3>
                            <p className="text-reGreen font-medium text-sm mb-2">Research Associate</p>
                            <p className="text-reDark/60 text-sm">Specializing in egalitarian ethnography and critical discourse analysis to uncover deep cultural narratives.</p>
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
                            <h3 className="font-bold text-lg text-reDark">David Nathan I.A., S.Ant.</h3>
                            <p className="text-reBlue font-medium text-sm mb-2">Co-Founder & Consultant</p>
                            <p className="text-reDark/60 text-sm">Bridging the gap between anthropological insight and actionable business strategy through mixed-method research.</p>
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
                            <h3 className="font-bold text-lg text-reDark">Faishal M. Shiddiq, S.Ant.</h3>
                            <p className="text-reGold font-medium text-sm mb-2">Co-Founder & Researcher</p>
                            <p className="text-reDark/60 text-sm">Designing robust research frameworks that integrate environmental sustainability with strategic business growth.</p>
                        </div>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
