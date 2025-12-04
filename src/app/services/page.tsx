
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { Globe, Zap, HeartHandshake, Users, FileText, Mic } from 'lucide-react';

export const metadata = {
    title: 'Services | Rekosentra Research & Consultancy',
    description: 'Our services include Grounded Ethnography, Rapid Sprints, Social Impact Evaluation, and Research Operations support.',
};

export default function ServicesPage() {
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
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
                        <p className="text-xl text-reWhite/80 max-w-3xl">
                            We offer two distinct streams of engagement: Strategic Consultancy for deep insights and Research Support for operational excellence.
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
                            <h2 className="text-3xl font-bold text-reDark">Strategic Consultancy</h2>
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
                                    <h3 className="text-xl font-bold text-reDark mb-4">Grounded Ethnography</h3>
                                    <p className="text-reDark/70 mb-6 flex-grow">
                                        Our flagship service. We spend time in the field, observing and interacting with your target audience to uncover deep, contextual insights that surveys miss.
                                    </p>
                                    <ul className="space-y-2 mb-8 text-sm text-reDark/80">
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> In-depth Interviews</li>
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> Participant Observation</li>
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> Cultural Analysis</li>
                                    </ul>
                                    <Button variant="outline" size="sm" className="w-full mt-auto" href="/grounded-ethnography">Learn More</Button>
                                </div>
                            </div>

                            {/* Service 2 */}
                            <div className="bg-reWhite rounded-2xl border border-reGrey hover:border-reGreen transition-all shadow-sm hover:shadow-md overflow-hidden flex flex-col">
                                <div className="relative h-48 w-full bg-reGold/20 flex items-center justify-center">
                                    <Zap className="w-16 h-16 text-reGold" />
                                </div>
                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="flex items-center gap-2 mb-4">
                                        <h3 className="text-xl font-bold text-reDark">Rapid Sprints</h3>
                                        <span className="bg-reGold/20 text-reDark text-xs px-2 py-1 rounded-full font-bold">Popular</span>
                                    </div>
                                    <p className="text-reDark/70 mb-6 flex-grow">
                                        For agile teams needing quick answers. We design, execute, and synthesize research in 2-week sprints to unblock your decision-making.
                                    </p>
                                    <ul className="space-y-2 mb-8 text-sm text-reDark/80">
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> Usability Testing</li>
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> Concept Validation</li>
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> 48h Turnaround Reports</li>
                                    </ul>
                                    <Button variant="outline" size="sm" className="w-full mt-auto" href="/rapid-sprints">Learn More</Button>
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
                                    <h3 className="text-xl font-bold text-reDark mb-4">Social Impact Evaluation</h3>
                                    <p className="text-reDark/70 mb-6 flex-grow">
                                        For NGOs and CSR programs. We measure the real-world impact of your interventions using rigorous qualitative and mixed-method approaches.
                                    </p>
                                    <ul className="space-y-2 mb-8 text-sm text-reDark/80">
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> Baseline & Endline Studies</li>
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> Theory of Change Workshops</li>
                                        <li className="flex items-start gap-2"><span className="text-reGreen font-bold">•</span> Beneficiary Stories</li>
                                    </ul>
                                    <Button variant="outline" size="sm" className="w-full mt-auto" href="/social-impact-evaluation">Learn More</Button>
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
                                <h2 className="text-3xl font-bold text-reDark">Research Operations Support</h2>
                            </div>
                            <p className="text-lg text-reDark/70 mb-10 max-w-3xl">
                                Already have a research team but need help with execution? We act as your local partner in Indonesia.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                                    <Users className="w-8 h-8 text-reBlue shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-reDark mb-2">Recruitment</h4>
                                        <p className="text-sm text-reDark/70">Finding niche participants across the archipelago, from urban professionals to rural farmers.</p>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                                    <Mic className="w-8 h-8 text-reBlue shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-reDark mb-2">Fieldwork Management</h4>
                                        <p className="text-sm text-reDark/70">Logistics, permits, and on-ground coordination for your visiting researchers.</p>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-xl shadow-sm flex items-start gap-4">
                                    <FileText className="w-8 h-8 text-reBlue shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-reDark mb-2">Transcription & Translation</h4>
                                        <p className="text-sm text-reDark/70">High-accuracy transcription (Bahasa Indonesia/Regional Dialects) and translation to English.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Pricing Table */}
                            <div className="mt-12 bg-white rounded-2xl shadow-sm overflow-hidden border border-reGrey">
                                <div className="bg-reBlue/10 px-6 py-4 border-b border-reBlue/20">
                                    <h3 className="font-bold text-reDark text-lg">Modular Service Rates</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-reGrey/20 text-reDark font-bold">
                                            <tr>
                                                <th className="px-6 py-4">Service</th>
                                                <th className="px-6 py-4">Unit</th>
                                                <th className="px-6 py-4">Starting Rate (IDR)</th>
                                                <th className="px-6 py-4">Notes</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-reGrey">
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">Audio Transcription</td>
                                                <td className="px-6 py-4 text-reDark/70">Per Minute</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 5,000</td>
                                                <td className="px-6 py-4 text-reDark/70">Verbatim, timestamps included.</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">Document Translation</td>
                                                <td className="px-6 py-4 text-reDark/70">Per Page</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 150,000</td>
                                                <td className="px-6 py-4 text-reDark/70">Bahasa Indonesia &harr; English.</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">Participant Recruitment</td>
                                                <td className="px-6 py-4 text-reDark/70">Per Pax</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 500,000</td>
                                                <td className="px-6 py-4 text-reDark/70">Includes screening and scheduling.</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-4 font-medium text-reDark">Field Assistant (Korlap)</td>
                                                <td className="px-6 py-4 text-reDark/70">Per Day</td>
                                                <td className="px-6 py-4 text-reGreen font-bold">Rp 1,500,000</td>
                                                <td className="px-6 py-4 text-reDark/70">Experienced local guide/fixer.</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="bg-reGrey/10 px-6 py-4 text-xs text-reDark/60 text-center">
                                    * Rates are indicative and may vary based on project complexity and location. Contact us for a precise quote.
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </section>

                {/* CTA */}
                <section className="text-center bg-reGold/10 rounded-3xl p-12 border border-reGold/20">
                    <FadeIn>
                        <h2 className="text-2xl md:text-3xl font-bold text-reDark mb-4">Not sure what you need?</h2>
                        <p className="text-reDark/70 mb-8 max-w-2xl mx-auto">
                            We can help you scope your research project to fit your budget and objectives.
                        </p>
                        <Button variant="primary">Book a Free Consultation</Button>
                    </FadeIn>
                </section>

            </div>
        </div>
    );
}
