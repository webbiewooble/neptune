/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import FeaturedProducts from './components/FeaturedProducts';
import VideoSection from './components/VideoSection';
import PromoBanner from './components/PromoBanner';
import TrustBadges from './components/TrustBadges';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-neptune-red selection:text-white">
      <Header />
      <main>
        <Hero />
        <CategoryGrid />
        <VideoSection />
        <FeaturedProducts />
        <PromoBanner />
        <TrustBadges />
      </main>
      <Footer />
    </div>
  );
}

