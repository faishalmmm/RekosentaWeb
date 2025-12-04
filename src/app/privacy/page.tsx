'use client';

import React from 'react';
import { FadeIn } from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';

export default function PrivacyPage() {
    const { t } = useLanguage();

    return (
        <div className="pb-20 pt-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <h1 className="text-4xl font-bold text-reDark mb-4">{t.privacy.title}</h1>
                    <p className="text-xl text-reDark/70 mb-12">{t.privacy.lastUpdated}</p>

                    <div className="prose prose-lg text-reDark/80 max-w-none">
                        <p>
                            {t.privacy.intro}
                        </p>

                        <h3>{t.privacy.sections.info.title}</h3>
                        <p>
                            {t.privacy.sections.info.content}
                        </p>

                        <h3>{t.privacy.sections.usage.title}</h3>
                        <p>
                            {t.privacy.sections.usage.content}
                        </p>
                        <ul>
                            {t.privacy.sections.usage.list.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>

                        <h3>{t.privacy.sections.participants.title}</h3>
                        <p>
                            {t.privacy.sections.participants.content}
                        </p>

                        <h3>{t.privacy.sections.security.title}</h3>
                        <p>
                            {t.privacy.sections.security.content}
                        </p>

                        <h3>{t.privacy.sections.rights.title}</h3>
                        <p>
                            {t.privacy.sections.rights.content}
                        </p>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
