import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import Categories from './components/sections/Categories';
import ShopByRoom from './components/sections/ShopByRoom';
import BeforeAfterSlider from './components/sections/BeforeAfterSlider';
import B2BPlatform from './components/sections/B2BPlatform';
import ProductPreviewArea from './components/sections/ProductPreviewArea';
import AIFeature from './components/sections/AIFeature';
import TrustSection from './components/sections/TrustSection';
import InspirationGallery from './components/sections/InspirationGallery';
import CTASection from './components/sections/CTASection';
import Footer from './components/sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen text-stone-900 selection:bg-[#D17A51]/20 selection:text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <ShopByRoom />
        <BeforeAfterSlider />
        <B2BPlatform />
        <ProductPreviewArea />
        <AIFeature />
        <TrustSection />
        <InspirationGallery />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
