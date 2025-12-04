'use client';

import React from 'react';
import { LanguageProvider } from '@/context/LanguageContext';

export const Providers = ({ children }: { children: React.ReactNode }) => {
    return (
        <LanguageProvider>
            {children}
        </LanguageProvider>
    );
};
