import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import FoodMenuSection from './components/FoodMenuSection';
import AmbienceSection from './components/AmbienceSection';
import GallerySection from './components/GallerySection';
import LocationFooter from './components/LocationFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F1D16] text-[#F6F1E7]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FoodMenuSection />
        <AmbienceSection />
        <GallerySection />
        <LocationFooter />
      </main>
    </div>
  );
}
