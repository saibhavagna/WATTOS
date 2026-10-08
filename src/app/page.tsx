import React from 'react';
import { LandingNavbar } from '@/components/landing/landing-navbar';
import { HeroSection } from '@/components/landing/hero-section';
import { ProblemSection } from '@/components/landing/problem-section';
import { LoopSection } from '@/components/landing/loop-section';
import { UseCaseSection } from '@/components/landing/usecase-section';
import { ScaleSection } from '@/components/landing/scale-section';
import { FinalCtaSection } from '@/components/landing/final-cta-section';
import { LandingFooter } from '@/components/landing/landing-footer';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingNavbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <LoopSection />
        <UseCaseSection />
        <ScaleSection />
        <FinalCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
