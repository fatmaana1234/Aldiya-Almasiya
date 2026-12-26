/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { WorkStepsSection } from './components/WorkStepsSection';
import { TestimonialsEmptySection } from './components/TestimonialsEmptySection';
import { FaqSection } from './components/FaqSection';
import { ConsultationFormSection } from './components/ConsultationFormSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { FloatingActions } from './components/FloatingActions';
import { ProjectDownloadButton } from './components/ProjectDownloadButton';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0B3C7A] overflow-x-clip">
      <Header />
      <main>
        <HeroSection />
        <TrustBar />
        <ServicesSection />
        <WhyUsSection />
        <BeforeAfterSection />
        <WorkStepsSection />
        <TestimonialsEmptySection />
        <FaqSection />
        <ConsultationFormSection />
      </main>
      <ContactFooterSection />
      <FloatingActions />
      <ProjectDownloadButton />
    </div>
  );
}
