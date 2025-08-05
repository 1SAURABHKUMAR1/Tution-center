import { useRef } from 'react';

import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import TutorRecruitment from '@/components/TutorRecruitment';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <div className="min-h-screen">
            <Navigation targetRef={ref} />
            <Hero targetRef={ref} />
            <Services targetRef={ref} />
            <HowItWorks targetRef={ref} />
            <TutorRecruitment />
            <ContactSection ref={ref} />
            <Footer />
        </div>
    );
};

export default Index;
