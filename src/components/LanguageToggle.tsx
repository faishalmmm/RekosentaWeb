'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export const LanguageToggle = () => {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex items-center bg-reGrey/20 rounded-full p-1 border border-reGrey/30">
            <button
                onClick={() => setLanguage('id')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 ${language === 'id'
                        ? 'bg-reWhite text-reDark shadow-sm'
                        : 'text-reDark/50 hover:text-reDark'
                    }`}
            >
                ID
            </button>
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 ${language === 'en'
                        ? 'bg-reWhite text-reDark shadow-sm'
                        : 'text-reDark/50 hover:text-reDark'
                    }`}
            >
                EN
            </button>
        </div>
    );
};
