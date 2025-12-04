'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { InsightCard } from '@/components/InsightCard';
import { FadeIn } from '@/components/FadeIn';
import { Search, Users, BarChart3, Globe, Zap, HeartHandshake } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const partners = [
  { name: 'BRIN', src: '/images/partners/brin-real.png', className: 'w-40 h-20 md:w-48 md:h-24' },
  { name: 'SEAMEO CECCEP', src: '/images/partners/seameo-v2.png', className: 'w-32 h-32 md:w-44 md:h-44' },
  { name: 'UPI', src: '/images/partners/upi-v2.png', className: 'w-32 h-32 md:w-44 md:h-44' },
  { name: 'Komnas Perempuan', src: '/images/partners/komnas-v2.png', className: 'w-48 h-16 md:w-64 md:h-24' },
  { name: 'BOI Research', src: '/images/partners/boi.png', className: 'w-32 h-16 md:w-40 md:h-20' },
  { name: 'MIU', src: '/images/partners/miu.png', className: 'w-24 h-24 md:w-32 md:h-32' },
  { name: 'Wego', src: '/images/partners/wego.png', className: 'w-32 h-16 md:w-40 md:h-20' },
  { name: 'Topremit', src: '/images/partners/topremit.png', className: 'w-32 h-16 md:w-40 md:h-20' },
  { name: 'UCD Dublin', src: '/images/partners/ucd.png', className: 'w-24 h-24 md:w-32 md:h-32' },
  { name: 'Tirtawening', src: '/images/partners/tirtawening.png', className: 'w-24 h-24 md:w-32 md:h-32' },
  { name: 'Unpad', src: '/images/partners/unpad.png', className: 'w-32 h-32 md:w-44 md:h-44' },
  { name: 'Kalibrr', src: '/images/partners/kalibrr.png', className: 'w-32 h-16 md:w-40 md:h-20' },
];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-reWhite overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="/images/hero-bg.png"
            alt="Abstract topographic data background"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-reWhite/80 via-reWhite/50 to-reWhite"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <FadeIn delay={0.1}>
              <h1 className="text-5xl md:text-6xl font-bold text-reDark tracking-tight mb-6 leading-tight">
                {t.hero.title}
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-xl text-reDark/70 mb-10 leading-relaxed max-w-2xl">
                {t.hero.subtitle}
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="primary">
                  {t.hero.startProject}
                </Button>
                <Button size="lg" variant="outline">
                  {t.hero.ourServices}
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-reGreen/5 to-transparent -z-10 rounded-bl-[100px]" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-reBlue/5 to-transparent -z-10 rounded-tr-[100px]" />
      </section>

      {/* Value Proposition Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-reDark mb-4">{t.valueProp.title}</h2>
          <p className="text-lg text-reDark/70 max-w-2xl mx-auto">
            {t.valueProp.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FadeIn delay={0.2} className="h-full">
            <div className="bg-reWhite p-8 rounded-2xl border border-reGrey hover:border-reGreen/50 transition-colors text-center h-full flex flex-col">
              <div className="w-16 h-16 bg-reGreen/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-reGreen" />
              </div>
              <h3 className="text-xl font-bold text-reDark mb-3">{t.valueProp.speedTitle}</h3>
              <p className="text-reDark/70 mb-6 flex-grow">
                {t.valueProp.speedDesc}
              </p>
              <Button variant="outline" href="/rapid-sprints" className="w-full mt-auto">
                {t.valueProp.learnMore}
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.3} className="flex items-center justify-center md:rotate-0 rotate-90">
            <div className="text-reGold font-bold text-2xl">+</div>
          </FadeIn>

          <FadeIn delay={0.4} className="h-full">
            <div className="bg-reWhite p-8 rounded-2xl border border-reGrey hover:border-reBlue/50 transition-colors text-center h-full flex flex-col">
              <div className="w-16 h-16 bg-reBlue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-reBlue" />
              </div>
              <h3 className="text-xl font-bold text-reDark mb-3">{t.valueProp.rigorTitle}</h3>
              <p className="text-reDark/70 mb-6 flex-grow">
                {t.valueProp.rigorDesc}
              </p>
              <Button variant="outline" href="/grounded-ethnography" className="w-full mt-auto">
                {t.valueProp.learnMore}
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="bg-reGrey/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-reDark mb-4">{t.expertise.title}</h2>
              <p className="text-lg text-reDark/70 max-w-xl">
                {t.expertise.subtitle}
              </p>
            </div>
            <Button variant="outline">{t.expertise.viewAll}</Button>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FadeIn delay={0.2} className="h-full">
              <InsightCard
                title={t.expertise.consultancyTitle}
                description={t.expertise.consultancyDesc}
                icon={Globe}
                href="/services#consultancy"
                imageSrc="/images/service-ethnography.png"
              />
            </FadeIn>
            <FadeIn delay={0.3} className="h-full">
              <InsightCard
                title={t.expertise.impactTitle}
                description={t.expertise.impactDesc}
                icon={HeartHandshake}
                href="/social-impact-evaluation"
                imageSrc="/images/service-impact.png"
              />
            </FadeIn>
            <FadeIn delay={0.4} className="h-full">
              <InsightCard
                title={t.expertise.opsTitle}
                description={t.expertise.opsDesc}
                icon={Users}
                href="/research-operations"
                imageSrc="/images/service-operations.png"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-reGrey/10 border-y border-reGrey overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <FadeIn>
            <p className="text-reDark/60 font-medium uppercase tracking-widest text-sm">{t.socialProof.trustedBy}</p>
          </FadeIn>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused]">
            {[...partners, ...partners].map((partner, index) => (
              <div key={`${partner.name}-${index}`} className="mx-8 md:mx-12 flex items-center justify-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                <div className={`relative ${partner.className}`}>
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up" delay={0.2}>
          <div className="bg-reDark rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t.cta.title}</h2>
              <p className="text-reWhite/80 text-lg mb-10 max-w-2xl mx-auto">
                {t.cta.desc}
              </p>
              <Button variant="primary" size="lg" className="bg-reGreen hover:bg-reGreen/90 text-white border-none">
                {t.cta.button}
              </Button>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] rounded-full bg-reGreen blur-3xl"></div>
              <div className="absolute bottom-[-50%] right-[-10%] w-[500px] h-[500px] rounded-full bg-reBlue blur-3xl"></div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}


