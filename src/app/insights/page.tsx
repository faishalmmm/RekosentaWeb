import React from 'react';
import InsightsContent from './InsightsContent';
import { client } from '@/sanity/lib/client';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Insights & Perspectives | Rekosentra Research & Consultancy',
    description: 'Explore our latest thinking, case studies, and reports on market research in Indonesia.',
};

import { projectId } from '@/sanity/env';

async function getInsights() {
    if (!projectId) {
        return [];
    }
    const query = `*[_type == "insight"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        publishedAt,
        mainImage,
        category,
        summary_en,
        summary_id
    }`;
    return client.fetch(query);
}

export default async function InsightsPage() {
    if (!projectId) {
        return (
            <div className="pt-32 pb-20 text-center">
                <h1 className="text-2xl font-bold text-reDark">CMS Setup Required</h1>
                <p className="text-reDark/70 mt-4">Please configure your Sanity Project ID in .env.local</p>
            </div>
        );
    }
    const insights = await getInsights();
    return <InsightsContent insights={insights} />;
}
