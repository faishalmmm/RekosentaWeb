'use client';

import React from 'react';
import { FadeIn } from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';

export default function FAQContent() {
    const { t } = useLanguage();

    return (
        <div className="pb-20 pt-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <h1 className="text-4xl font-bold text-reDark mb-4">{t.faq.title}</h1>
                    <p className="text-xl text-reDark/70 mb-12">{t.faq.subtitle}</p>

                    <div className="space-y-12">
                        {/* Section 1 */}
                        <section>
                            <h2 className="text-2xl font-bold text-reDark mb-6 border-b border-reGrey pb-2">{t.faq.general.title}</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-bold text-reDark mb-2">{t.faq.general.q1.q}</h3>
                                    <p className="text-reDark/80 leading-relaxed">
                                        {t.faq.general.q1.a}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-reDark mb-2">{t.faq.general.q2.q}</h3>
                                    <p className="text-reDark/80 leading-relaxed">
                                        {t.faq.general.q2.a}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Section 2 */}
                        <section>
                            <h2 className="text-2xl font-bold text-reDark mb-6 border-b border-reGrey pb-2">{t.faq.methodology.title}</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-bold text-reDark mb-2">{t.faq.methodology.q1.q}</h3>
                                    <p className="text-reDark/80 leading-relaxed">
                                        {t.faq.methodology.q1.a}
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-reDark mb-2">{t.faq.methodology.q2.q}</h3>
                                    <p className="text-reDark/80 leading-relaxed">
                                        {t.faq.methodology.q2.a}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Section 3 */}
                        <section>
                            <h2 className="text-2xl font-bold text-reDark mb-6 border-b border-reGrey pb-2">{t.faq.compliance.title}</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-bold text-reDark mb-2">{t.faq.compliance.q1.q}</h3>
                                    <p className="text-reDark/80 leading-relaxed">
                                        {t.faq.compliance.q1.a}
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
