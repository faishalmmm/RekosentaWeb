'use client';

import React from 'react';
import { FadeIn } from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';

export default function ReachSurveyPrivacyContent() {
    const { t } = useLanguage();

    return (
        <div className="pb-20 pt-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <h1 className="text-4xl font-bold text-reDark mb-4">{t.reachSurveyPrivacy.title}</h1>
                    <p className="text-xl text-reDark/70 mb-12">{t.reachSurveyPrivacy.lastUpdated}</p>

                    <div className="prose prose-lg text-reDark/80 max-w-none">
                        <p>
                            {t.reachSurveyPrivacy.intro}
                        </p>

                        <h3>{t.reachSurveyPrivacy.sections.data.title}</h3>
                        <p>
                            {t.reachSurveyPrivacy.sections.data.content}
                        </p>

                        <h3>{t.reachSurveyPrivacy.sections.anonymity.title}</h3>
                        <p>
                            {t.reachSurveyPrivacy.sections.anonymity.content}
                        </p>

                        <h3>{t.reachSurveyPrivacy.sections.sensitive.title}</h3>
                        <p>
                            {t.reachSurveyPrivacy.sections.sensitive.content}
                        </p>

                        <h3>{t.reachSurveyPrivacy.sections.retention.title}</h3>
                        <p>
                            {t.reachSurveyPrivacy.sections.retention.content}
                        </p>

                        <h3>{t.reachSurveyPrivacy.sections.contact.title}</h3>
                        <p>
                            {t.reachSurveyPrivacy.sections.contact.content}
                        </p>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
