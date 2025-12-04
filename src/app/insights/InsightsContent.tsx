'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { ArrowRight, FileText, TrendingUp, Briefcase } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { urlFor } from '@/sanity/lib/image';

interface Insight {
    _id: string;
    title: string;
    slug: { current: string };
    publishedAt: string;
    mainImage: any;
    category: string;
    summary_en: string;
    summary_id: string;
}

interface InsightsContentProps {
    insights: Insight[];
}

export default function InsightsContent({ insights }: InsightsContentProps) {
    const { t, language } = useLanguage();

    const getIcon = (category: string) => {
        switch (category) {
            case 'White Paper': return FileText;
            case 'Trend Report': return TrendingUp;
            case 'Case Study': return Briefcase;
            default: return FileText;
        }
    };

    const getColor = (category: string) => {
        switch (category) {
            case 'White Paper': return 'text-reBlue';
            case 'Trend Report': return 'text-reGold';
            case 'Case Study': return 'text-reGreen';
            default: return 'text-reBlue';
        }
    };

    return (
        <div className="pb-20">
            {/* Header */}
            <section className="bg-reWhite pt-20 pb-16 border-b border-reGrey">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold text-reDark mb-6">{t.insights.title}</h1>
                        <p className="text-xl text-reDark/70 max-w-3xl mx-auto leading-relaxed">
                            {t.insights.subtitle}
                        </p>
                    </FadeIn>
                </div>
            </section>

            {/* Featured Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                <FadeIn>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg group">
                            <div className="absolute inset-0 bg-reDark/20 group-hover:bg-transparent transition-colors z-10"></div>
                            <Image
                                src="/images/insight-featured.png"
                                alt="Featured Insight"
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <span className="bg-reGreen/10 text-reGreen px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{t.insights.featured.tag}</span>
                                <span className="text-reDark/50 text-sm">{t.insights.featured.date}</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-reDark mb-6 leading-tight">
                                {t.insights.featured.title}
                            </h2>
                            <p className="text-reDark/70 text-lg mb-8 leading-relaxed">
                                {t.insights.featured.desc}
                            </p>
                            <Button variant="outline" className="gap-2">
                                {t.insights.featured.button} <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </FadeIn>

                {/* Filter / Categories (Visual Only for now) */}
                <FadeIn delay={0.1}>
                    <div className="flex flex-wrap gap-4 mb-12 justify-center">
                        <button className="px-6 py-2 rounded-full bg-reDark text-white font-medium text-sm">{t.insights.filters.all}</button>
                        <button className="px-6 py-2 rounded-full bg-reGrey/20 text-reDark/70 hover:bg-reGrey/40 font-medium text-sm transition-colors">{t.insights.filters.whitePapers}</button>
                        <button className="px-6 py-2 rounded-full bg-reGrey/20 text-reDark/70 hover:bg-reGrey/40 font-medium text-sm transition-colors">{t.insights.filters.caseStudies}</button>
                        <button className="px-6 py-2 rounded-full bg-reGrey/20 text-reDark/70 hover:bg-reGrey/40 font-medium text-sm transition-colors">{t.insights.filters.trendReports}</button>
                    </div>
                </FadeIn>

                {/* Grid */}
                <FadeIn delay={0.2}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {insights.map((item) => {
                            const Icon = getIcon(item.category);
                            const colorClass = getColor(item.category);
                            const summary = language === 'id' ? item.summary_id : item.summary_en;

                            return (
                                <div key={item._id} className="bg-white rounded-xl border border-reGrey overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col">
                                    <div className="relative h-48 bg-reGrey/30">
                                        {item.mainImage ? (
                                            <Image
                                                src={urlFor(item.mainImage).url()}
                                                alt={item.title}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-reDark/20">
                                                <Icon className="w-12 h-12" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className={`text-xs font-bold uppercase tracking-wider ${colorClass}`}>{item.category}</span>
                                            <span className="text-xs text-reDark/40">{new Date(item.publishedAt).toLocaleDateString()}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-reDark mb-3 group-hover:text-reGreen transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-reDark/70 text-sm mb-6 flex-grow line-clamp-3">
                                            {summary}
                                        </p>
                                        <a href={`/insights/${item.slug.current}`} className="inline-flex items-center text-reGreen font-bold text-sm hover:underline">
                                            {t.insights.readMore} <ArrowRight className="w-4 h-4 ml-1" />
                                        </a>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </FadeIn>
            </section>

            {/* Newsletter / Download Gate */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
                <FadeIn>
                    <div className="bg-reBlue/5 rounded-3xl p-12 text-center border border-reBlue/10">
                        <h2 className="text-2xl font-bold text-reDark mb-4">{t.insights.newsletter.title}</h2>
                        <p className="text-reDark/70 mb-8">
                            {t.insights.newsletter.desc}
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder={t.insights.newsletter.placeholder}
                                className="flex-grow px-6 py-3 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none"
                            />
                            <Button variant="primary" className="bg-reBlue hover:bg-reBlue/90 border-none text-white whitespace-nowrap">
                                {t.insights.newsletter.button}
                            </Button>
                        </form>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
