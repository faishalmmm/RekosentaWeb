export type Translations = {
    nav: {
        home: string;
        services: string;
        insights: string;
        about: string;
        contact: string;
        getStarted: string;
    };
    hero: {
        title: string;
        subtitle: string;
        startProject: string;
        ourServices: string;
    };
    valueProp: {
        title: string;
        subtitle: string;
        speedTitle: string;
        speedDesc: string;
        learnMore: string;
        rigorTitle: string;
        rigorDesc: string;
    };
    expertise: {
        title: string;
        subtitle: string;
        viewAll: string;
        consultancyTitle: string;
        consultancyDesc: string;
        impactTitle: string;
        impactDesc: string;
        opsTitle: string;
        opsDesc: string;
    };
    socialProof: {
        trustedBy: string;
    };
    cta: {
        title: string;
        desc: string;
        button: string;
    };
    footer: {
        description: string;
        company: string;
        services: string;
        additionalInfo: string;
        contact: string;
        rights: string;
        aboutUs: string;
        strategicConsultancy: string;
        groundedEthnography: string;
        socialImpact: string;
        fieldResearch: string;
        faq: string;
        terms: string;
        privacy: string;
        reachSurveyTerms: string;
        reachSurveyPrivacy: string;
    };
    about: {
        hero: {
            title: string;
            description: string;
        };
        story: {
            title: string;
            p1: string;
            p2: string;
            p3: string;
        };
        philosophy: {
            title: string;
            subtitle: string;
            contextualTitle: string;
            contextualDesc: string;
            humanistTitle: string;
            humanistDesc: string;
            sustainableTitle: string;
            sustainableDesc: string;
        };
        compliance: {
            title: string;
            description: string;
            pii: string;
            consent: string;
            governance: string;
            compliantText: string;
        };
        team: {
            title: string;
            nissaRole: string;
            nissaDesc: string;
            davidRole: string;
            davidDesc: string;
            faishalRole: string;
            faishalDesc: string;
        };
    };
    insights: {
        title: string;
        subtitle: string;
        featured: {
            tag: string;
            date: string;
            title: string;
            desc: string;
            button: string;
        };
        filters: {
            all: string;
            whitePapers: string;
            caseStudies: string;
            trendReports: string;
        };
        items: {
            rural: {
                title: string;
                category: string;
                summary: string;
            };
            warung: {
                title: string;
                category: string;
                summary: string;
            };
            genz: {
                title: string;
                category: string;
                summary: string;
            };
        };
        newsletter: {
            title: string;
            desc: string;
            placeholder: string;
            button: string;
        };
        readMore: string;
    };
    servicesPage: {
        title: string;
        subtitle: string;
        consultancy: {
            title: string;
            ethnography: {
                title: string;
                desc: string;
                points: string[];
            };
            sprints: {
                title: string;
                tag: string;
                desc: string;
                points: string[];
            };
            impact: {
                title: string;
                desc: string;
                points: string[];
            };
            learnMore: string;
        };
        ops: {
            title: string;
            desc: string;
            recruitment: {
                title: string;
                desc: string;
            };
            fieldwork: {
                title: string;
                desc: string;
            };
            transcription: {
                title: string;
                desc: string;
            };
            rates: {
                title: string;
                headers: string[];
                items: {
                    transcription: { service: string; unit: string; notes: string };
                    translation: { service: string; unit: string; notes: string };
                    recruitment: { service: string; unit: string; notes: string };
                    assistant: { service: string; unit: string; notes: string };
                };
                disclaimer: string;
            };
        };
        cta: {
            title: string;
            desc: string;
            button: string;
        };
    };
    faq: {
        title: string;
        subtitle: string;
        general: {
            title: string;
            q1: { q: string; a: string };
            q2: { q: string; a: string };
        };
        methodology: {
            title: string;
            q1: { q: string; a: string };
            q2: { q: string; a: string };
        };
        compliance: {
            title: string;
            q1: { q: string; a: string };
        };
    };
    terms: {
        title: string;
        lastUpdated: string;
        intro: string;
        sections: {
            services: { title: string; content: string };
            ip: { title: string; content: string };
            confidentiality: { title: string; content: string };
            payment: { title: string; content: string };
            liability: { title: string; content: string };
            law: { title: string; content: string };
            contact: { title: string; content: string };
        };
    };
    reachSurveyPrivacy: {
        title: string;
        lastUpdated: string;
        intro: string;
        sections: {
            data: { title: string; content: string };
            anonymity: { title: string; content: string };
            sensitive: { title: string; content: string };
            retention: { title: string; content: string };
            contact: { title: string; content: string };
        };
    };
    researchOps: {
        hero: {
            title: string;
            desc: string;
        };
        intro: {
            title: string;
            p1: string;
            p2: string;
            why: {
                title: string;
                points: {
                    access: string;
                    compliance: string;
                    quality: string;
                };
            };
        };
        services: {
            title: string;
            desc: string;
            recruitment: { title: string; desc: string };
            translation: { title: string; desc: string };
            permits: { title: string; desc: string };
        };
        cta: {
            title: string;
            desc: string;
            button: string;
        };
    };
    groundedEthnography: {
        hero: {
            title: string;
            desc: string;
        };
        intro: {
            title: string;
            p1: string;
            p2: string;
            characteristics: {
                title: string;
                points: {
                    immersive: string;
                    contextual: string;
                    bottomUp: string;
                };
            };
        };
        process: {
            title: string;
            desc: string;
            steps: {
                immersion: { title: string; desc: string };
                observation: { title: string; desc: string };
                synthesis: { title: string; desc: string };
            };
        };
        cta: {
            title: string;
            desc: string;
            button: string;
        };
    };
    rapidSprints: {
        hero: {
            title: string;
            desc: string;
        };
        intro: {
            title: string;
            p1: string;
            p2: string;
            why: {
                title: string;
                points: {
                    agility: string;
                    focus: string;
                    momentum: string;
                };
            };
        };
        cycle: {
            title: string;
            desc: string;
            steps: {
                scoping: { title: string; desc: string };
                fieldwork: { title: string; desc: string };
                synthesis: { title: string; desc: string };
                delivery: { title: string; desc: string };
            };
        };
        cta: {
            title: string;
            desc: string;
            button: string;
        };
    };
    privacy: {
        title: string;
        lastUpdated: string;
        intro: string;
        sections: {
            info: { title: string; content: string };
            usage: { title: string; content: string; list: string[] };
            participants: { title: string; content: string };
            security: { title: string; content: string };
            rights: { title: string; content: string };
        };
    };
    reachSurveyTerms: {
        title: string;
        lastUpdated: string;
        intro: string;
        sections: {
            participation: { title: string; content: string };
            accuracy: { title: string; content: string };
            incentives: { title: string; content: string };
            availability: { title: string; content: string };
            conduct: { title: string; content: string };
        };
    };
    socialImpact: {
        hero: {
            title: string;
            desc: string;
        };
        intro: {
            title: string;
            p1: string;
            p2: string;
            focus: {
                title: string;
                points: {
                    accountability: string;
                    learning: string;
                    sustainability: string;
                };
            };
        };
        lifecycle: {
            title: string;
            desc: string;
            stages: {
                baseline: { title: string; desc: string };
                midline: { title: string; desc: string };
                endline: { title: string; desc: string };
            };
        };
        cta: {
            title: string;
            desc: string;
            button: string;
        };
    };
};
