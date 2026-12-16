/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { WhatChangesSection } from './components/WhatChangesSection';
import { SampleBuildsSection } from './components/SampleBuildsSection';
import { CalculatorSection } from './components/CalculatorSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FounderAndAuditSection } from './components/FounderAndAuditSection';
import { FaqContactClosingSection } from './components/FaqContactClosingSection';
import { CallToActionButton } from './components/MotionPrimitives';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F2EC] text-[#0F2A22] overflow-x-clip">
        <Header />

        <main>
          <HeroSection />
          <MarqueeSection />
          <WhatChangesSection />
          <SampleBuildsSection />
          <CalculatorSection />
          <HowItWorksSection />
          <FounderAndAuditSection />
          <FaqContactClosingSection />
        </main>

        {/* Mobile sticky CTA bar (compact, under 15% mobile viewport height) */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F2A22]/95 backdrop-blur-md border-t border-[#183D32] px-4 py-2.5">
          <CallToActionButton size="md" className="w-full py-3" />
        </div>
      </div>
    </MotionConfig>
  );
}
