import React from 'react';
import Image from 'next/image';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { HeartHandshake, BarChart3, Scale, CheckCircle } from 'lucide-react';

export default function SocialImpactEvaluationPage() {
    return (
        <div className="flex flex-col gap-20 pb-20">
            {/* Hero Section */}
            <section className="relative bg-reDark text-white pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="/images/hero-bg.png"
                        alt="Social Impact Background"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <FadeIn>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">Social Impact Evaluation</h1>
                        <p className="text-xl text-reWhite/80 max-w-2xl leading-relaxed">
                            Measuring the real-world change driven by your programs through rigorous, data-driven evaluation frameworks.
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* What is it? */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <FadeIn>
                        <h2 className="text-3xl font-bold text-reDark mb-6">Evidence-Based Impact</h2>
                        <div className="prose prose-lg text-reDark/70">
                            <p className="mb-4">
                                For NGOs, CSR initiatives, and development agencies, good intentions aren't enough. You need proof of impact. Our Social Impact Evaluation services provide the rigorous evidence required to demonstrate effectiveness, secure funding, and improve program outcomes.
                            </p>
                            <p>
                                We combine quantitative metrics with qualitative depth to tell the complete story of your intervention. From baseline surveys to endline assessments, we ensure your impact is measured accurately and ethically.
                            </p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="bg-reGrey/20 rounded-3xl p-8 border border-reGrey">
                            <h3 className="text-xl font-bold text-reDark mb-4 flex items-center gap-2">
                                <HeartHandshake className="text-reBlue" />
                                Our Focus Areas
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reBlue/20 flex items-center justify-center text-reBlue font-bold text-xs shrink-0">1</div>
                                    <span className="text-reDark/80"><strong>Accountability:</strong> Transparent reporting for stakeholders and donors.</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reBlue/20 flex items-center justify-center text-reBlue font-bold text-xs shrink-0">2</div>
                                    <span className="text-reDark/80"><strong>Learning:</strong> Identifying what works, what doesn't, and why.</span>
                                </li>
                                <li className="flex gap-3">
                                    <div className="w-6 h-6 rounded-full bg-reBlue/20 flex items-center justify-center text-reBlue font-bold text-xs shrink-0">3</div>
                                    <span className="text-reDark/80"><strong>Sustainability:</strong> Ensuring long-term benefits for communities.</span>
                                </li>
                            </ul>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Evaluation Framework */}
            <section className="bg-reGrey/10 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeIn className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-reDark mb-4">Evaluation Lifecycle</h2>
                        <p className="text-reDark/70 max-w-2xl mx-auto">
                            Comprehensive support at every stage of your program's journey.
                        </p>
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FadeIn delay={0.1} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGreen/10 rounded-xl flex items-center justify-center mb-6 text-reGreen">
                                    <Scale size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">Baseline Studies</h3>
                                <p className="text-reDark/70">
                                    Establishing the starting point. We gather initial data to understand the pre-intervention context and set realistic benchmarks.
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.2} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reBlue/10 rounded-xl flex items-center justify-center mb-6 text-reBlue">
                                    <BarChart3 size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">Midline Assessment</h3>
                                <p className="text-reDark/70">
                                    Tracking progress. We assess ongoing implementation to identify course corrections and ensure the program stays on track.
                                </p>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.3} className="h-full">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-reGrey h-full">
                                <div className="w-12 h-12 bg-reGold/10 rounded-xl flex items-center justify-center mb-6 text-reGold">
                                    <CheckCircle size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-reDark mb-3">Endline & Impact</h3>
                                <p className="text-reDark/70">
                                    Measuring success. We evaluate final outcomes against the baseline to quantify impact and derive lessons for future programs.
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
                        <h2 className="text-3xl font-bold mb-6">Prove Your Impact</h2>
                        <p className="text-reWhite/80 mb-8 max-w-2xl mx-auto">
                            Partner with us to measure what matters and amplify your social contribution.
                        </p>
                        <Button variant="primary" size="lg" className="bg-reBlue hover:bg-reBlue/90 border-none text-white">
                            Consult an Expert
                        </Button>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
