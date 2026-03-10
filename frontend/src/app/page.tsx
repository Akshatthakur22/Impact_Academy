'use client';

import {
  Navbar,
  HeroSection,
  ProgramsSection,
  TransformationSection,
  AchievementsSection,
  CoachesSection,
  BranchesSection,
  SocialMediaSection,
  FinalCTA,
  Footer,
} from '@/components/landing';

/**
 * Landing Page — Impact Academy
 *
 * Psychological conversion funnel:
 *   Attention (Hero)
 *   → Value (Programs)
 *   → Trust (Transformation outcomes)
 *   → Proof (Achievements & stats)
 *   → Authority (Coaches)
 *   → Convenience (Branches)
 *   → Conversion (Final CTA)
 */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--color-apple-canvas)] text-[#1D1D1F] overflow-x-hidden selection:bg-[#0071E3] selection:text-white">
      <Navbar />
      <HeroSection />
      <ProgramsSection />
      <TransformationSection />
      <AchievementsSection />
      <CoachesSection />
      <SocialMediaSection />
      <BranchesSection />
      <FinalCTA />
      <Footer />
      
    </div>
  );
}