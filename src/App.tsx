/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppShowcase } from './components/AppShowcase';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowToAndBenefits } from './components/HowToAndBenefits';
import { Navbar } from './components/Navbar';
import { ProblemAndFeatures } from './components/ProblemAndFeatures';

export default function App() {
  return (
    <div className="genz-canvas-bg min-h-screen text-[#20332D] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemAndFeatures />
        <AppShowcase />
        <HowToAndBenefits />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
