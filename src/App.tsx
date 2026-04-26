import Navbar from './sections/Navbar';
import HeroSection from './sections/HeroSection';
import WhatIsSection from './sections/WhatIsSection';
import FeaturesSection from './sections/FeaturesSection';
import ReposSection from './sections/ReposSection';
import FooterSection from './sections/FooterSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-void">
      <Navbar />
      <main>
        <HeroSection />
        <WhatIsSection />
        <FeaturesSection />
        <ReposSection />
        <FooterSection />
      </main>
    </div>
  );
}
