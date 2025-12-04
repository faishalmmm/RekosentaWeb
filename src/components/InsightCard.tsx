import React from 'react';
import Image from 'next/image';
import { LucideIcon } from 'lucide-react';

import { Button } from './Button';

interface InsightCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    href?: string;
    imageSrc?: string;
}

export const InsightCard = ({ title, description, icon: Icon, href, imageSrc }: InsightCardProps) => {
    return (
        <div className="bg-reWhite rounded-xl shadow-sm border border-reGrey hover:shadow-md transition-shadow duration-300 flex flex-col h-full overflow-hidden group">
            {imageSrc && (
                <div className="relative h-48 w-full overflow-hidden">
                    <Image
                        src={imageSrc}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-reDark/60 to-transparent opacity-60"></div>
                </div>
            )}
            <div className={`p-6 flex flex-col flex-grow ${!imageSrc ? 'border-t-4 border-reGold' : ''}`}>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${imageSrc ? 'bg-reWhite/90 shadow-sm -mt-10 relative z-10' : 'bg-reBlue/10'}`}>
                    <Icon className={`${imageSrc ? 'text-reDark' : 'text-reBlue'} w-6 h-6`} />
                </div>
                <h3 className="font-bold text-xl text-reDark mb-2">{title}</h3>
                <p className="text-reDark/80 leading-relaxed text-sm flex-grow mb-4">
                    {description}
                </p>
                {href && (
                    <Button variant="outline" size="sm" href={href} className="mt-auto self-start">
                        Learn more
                    </Button>
                )}
            </div>
        </div>
    );
};
