
import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { ArrowRight, FileText, TrendingUp, Briefcase } from 'lucide-react';

export const metadata = {
    title: 'Insights | Rekosentra Research & Consultancy',
    description: 'Case studies, white papers, and trends from Indonesia\'s leading contextual intelligence agency.',
};

const insights = [
    {
        id: 1,
        title: "The Digital Village: Rural Digitalization in West Java",
        category: "White Paper",
        date: "October 15, 2025",
        summary: "How internet penetration is reshaping social dynamics and economic opportunities in rural Sundanese communities.",
        image: "/images/insight-rural.png",
        icon: FileText,
        color: "text-reBlue"
    },
    {
        id: 2,
        title: "Understanding the 'Warung' Economy",
        category: "Case Study",
        date: "September 28, 2025",
        summary: "Problem: FMCG sales dropping. Insight: The role of the Warung owner as a community influencer. Solution: A B2B loyalty program.",
        image: "/images/insight-warung.png",
        icon: Briefcase,
        color: "text-reGreen"
    },
    {
        id: 3,
        title: "Gen Z in Indonesia: Beyond the Stereotypes",
        category: "Trend Report",
        date: "November 5, 2025",
        summary: "A deep dive into the values, consumption habits, and aspirations of the post-Reformasi generation.",
        image: "/images/insight-genz.png",
        icon: TrendingUp,
        color: "text-reGold"
    }
];

export default function InsightsPage() {
    return (
        <div className="pb-20">
            {/* Header */}
            <section className="bg-reWhite pt-20 pb-16 border-b border-reGrey">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <FadeIn>
                        <h1 className="text-4xl md:text-5xl font-bold text-reDark mb-6">Insights & Perspectives</h1>
                        <p className="text-xl text-reDark/70 max-w-3xl mx-auto leading-relaxed">
                            Navigating the complexity of Indonesia through data, culture, and context.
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
                                <span className="bg-reGreen/10 text-reGreen px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Featured Report</span>
                                <span className="text-reDark/50 text-sm">November 2025</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-reDark mb-6 leading-tight">
                                The Future of Islamic Finance in Urban Java
                            </h2>
                            <p className="text-reDark/70 text-lg mb-8 leading-relaxed">
                                We surveyed 2,000 urban millennials to understand how faith and modernity intersect in their financial decision-making. The results challenge conventional wisdom.
                            </p>
                            <Button variant="outline" className="gap-2">
                                Read Full Report <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </FadeIn>

                {/* Filter / Categories (Visual Only for now) */}
                <FadeIn delay={0.1}>
                    <div className="flex flex-wrap gap-4 mb-12 justify-center">
                        <button className="px-6 py-2 rounded-full bg-reDark text-white font-medium text-sm">All</button>
                        <button className="px-6 py-2 rounded-full bg-reGrey/20 text-reDark/70 hover:bg-reGrey/40 font-medium text-sm transition-colors">White Papers</button>
                        <button className="px-6 py-2 rounded-full bg-reGrey/20 text-reDark/70 hover:bg-reGrey/40 font-medium text-sm transition-colors">Case Studies</button>
                        <button className="px-6 py-2 rounded-full bg-reGrey/20 text-reDark/70 hover:bg-reGrey/40 font-medium text-sm transition-colors">Trend Reports</button>
                    </div>
                </FadeIn>

                {/* Grid */}
                <FadeIn delay={0.2}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {insights.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl border border-reGrey overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col">
                                <div className="relative h-48 bg-reGrey/30">
                                    {/* Placeholder for image if not available */}
                                    <div className="absolute inset-0 flex items-center justify-center text-reDark/20">
                                        <item.icon className="w-12 h-12" />
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className={`text-xs font-bold uppercase tracking-wider ${item.color}`}>{item.category}</span>
                                        <span className="text-xs text-reDark/40">{item.date}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-reDark mb-3 group-hover:text-reGreen transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-reDark/70 text-sm mb-6 flex-grow">
                                        {item.summary}
                                    </p>
                                    <a href="#" className="inline-flex items-center text-reGreen font-bold text-sm hover:underline">
                                        Read More <ArrowRight className="w-4 h-4 ml-1" />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </FadeIn>
            </section>

            {/* Newsletter / Download Gate */}
            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
                <FadeIn>
                    <div className="bg-reBlue/5 rounded-3xl p-12 text-center border border-reBlue/10">
                        <h2 className="text-2xl font-bold text-reDark mb-4">Stay Contextual</h2>
                        <p className="text-reDark/70 mb-8">
                            Join 5,000+ researchers and business leaders who receive our monthly "Contextual Intelligence" digest.
                        </p>
                        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-grow px-6 py-3 rounded-lg border border-reGrey focus:ring-2 focus:ring-reBlue outline-none"
                            />
                            <Button variant="primary" className="bg-reBlue hover:bg-reBlue/90 border-none text-white whitespace-nowrap">
                                Subscribe
                            </Button>
                        </form>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
}
