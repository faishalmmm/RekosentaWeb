'use client';

import React from 'react';
import { FadeIn } from '@/components/FadeIn';
import { useLanguage } from '@/context/LanguageContext';

export default function ReachSurveyTermsPage() {
    const { t } = useLanguage();

    return (
        <div className="pb-20 pt-32">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <h1 className="text-4xl font-bold text-reDark mb-4">{t.reachSurveyTerms.title}</h1>
                    <p className="text-xl text-reDark/70 mb-12">{t.reachSurveyTerms.lastUpdated}</p>

                    <div className="prose prose-lg text-reDark/80 max-w-none">
                        <p>
                            {t.reachSurveyTerms.intro}
                        </p>

                        <h3>{t.reachSurveyTerms.sections.participation.title}</h3>
                        <p>
                            {t.reachSurveyTerms.sections.participation.content}
                        </p>

                        <h3>{t.reachSurveyTerms.sections.accuracy.title}</h3>
                        <p>
                            {t.reachSurveyTerms.sections.accuracy.content}
                        </p>

                        <h3>{t.reachSurveyTerms.sections.incentives.title}</h3>
                        <p>
                            {t.reachSurveyTerms.sections.incentives.content}
                        </p>

                        <h3>{t.reachSurveyTerms.sections.availability.title}</h3>
                        <p>
                            {t.reachSurveyTerms.sections.availability.content}
                        </p>

                        <h3>{t.reachSurveyTerms.sections.conduct.title}</h3>
                        <p>
                            {t.reachSurveyTerms.sections.conduct.content}
                        </p>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
