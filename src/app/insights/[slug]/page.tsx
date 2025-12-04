import React from 'react';
import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import { PortableText } from '@portabletext/react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { FadeIn } from '@/components/FadeIn';
import { Button } from '@/components/Button';
import { ArrowLeft } from 'lucide-react';

interface InsightPageProps {
    params: {
        slug: string;
    };
}

export const dynamic = 'force-dynamic';

import { projectId } from '@/sanity/env';

async function getInsight(slug: string) {
    if (!projectId) {
        return null;
    }
    const query = `*[_type == "insight" && slug.current == "${slug}"][0] {
        _id,
        title,
        publishedAt,
        mainImage,
        category,
        body_en,
        body_id
    }`;
    return client.fetch(query);
}

export default async function InsightPage({ params }: InsightPageProps) {
    if (!projectId) {
        return (
            <div className="pt-32 pb-20 text-center">
                <h1 className="text-2xl font-bold text-reDark">CMS Setup Required</h1>
                <p className="text-reDark/70 mt-4">Please configure your Sanity Project ID in .env.local</p>
            </div>
        );
    }

    const insight = await getInsight(params.slug);

    if (!insight) {
        notFound();
    }

    return (
        <div className="pb-20 pt-32">
            <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-8">
                        <Button href="/insights" variant="outline" className="gap-2 mb-8">
                            <ArrowLeft className="w-4 h-4" /> Back to Insights
                        </Button>
                        <div className="flex items-center gap-4 mb-4">
                            <span className="bg-reGreen/10 text-reGreen px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">{insight.category}</span>
                            <span className="text-reDark/50 text-sm">{new Date(insight.publishedAt).toLocaleDateString()}</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-reDark mb-8 leading-tight">{insight.title}</h1>
                    </div>

                    {insight.mainImage && (
                        <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-lg mb-12">
                            <Image
                                src={urlFor(insight.mainImage).url()}
                                alt={insight.title}
                                fill
                                className="object-cover"
                            />
                        </div>
                    )}

                    <div className="prose prose-lg prose-reDark max-w-none">
                        {/* Note: We are defaulting to English body for now. 
                            To support switching, we would need to make this a client component 
                            or pass the language param. For simplicity in this step, showing EN. */}
                        <PortableText value={insight.body_en} />
                    </div>
                </FadeIn>
            </article>
        </div>
    );
}
