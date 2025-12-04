'use client';

import React from 'react';
import { FadeIn } from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';

export default function TermsContent() {
    const { t } = useLanguage();

    return (
        <div className="pb-20 pt-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <h1 className="text-4xl font-bold text-reDark mb-4">{t.terms.title}</h1>
                    <p className="text-xl text-reDark/70 mb-12">{t.terms.lastUpdated}</p>

                    <div className="prose prose-lg text-reDark/80 max-w-none">
                        <p>
                            {t.terms.intro}
                        </p>

                        <h3>{t.terms.sections.services.title}</h3>
                        <p>
                            {t.terms.sections.services.content}
                        </p>

                        <h3>{t.terms.sections.ip.title}</h3>
                        <p>
                            {t.terms.sections.ip.content}
                        </p>

                        <h3>{t.terms.sections.confidentiality.title}</h3>
                        <p>
                            {t.terms.sections.confidentiality.content}
                        </p>

                        <h3>{t.terms.sections.payment.title}</h3>
                        <p>
                            {t.terms.sections.payment.content}
                        </p>

                        <h3>{t.terms.sections.liability.title}</h3>
                        <p>
                            {t.terms.sections.liability.content}
                        </p>

                        <h3>{t.terms.sections.law.title}</h3>
                        <p>
                            {t.terms.sections.law.content}
                        </p>

                        <h3>{t.terms.sections.contact.title}</h3>
                        <p>
                            {t.terms.sections.contact.content}
                        </p>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
