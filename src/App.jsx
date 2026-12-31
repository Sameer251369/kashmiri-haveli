import { MotionConfig } from 'framer-motion';
import Navbar from './components/layout/Navbar.jsx';
import MobileActionBar from './components/layout/MobileActionBar.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './sections/Hero.jsx';
import Story from './sections/Story.jsx';
import SignatureDishes from './sections/SignatureDishes.jsx';
import MenuSection from './sections/MenuSection.jsx';
import Kehwa from './sections/Kehwa.jsx';
import Gallery from './sections/Gallery.jsx';
import Visit from './sections/Visit.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:rounded-control focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-walnut"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <Story />
        <SignatureDishes />
        <MenuSection />
        <Kehwa />
        <Gallery />
        <Visit />
      </main>

      <MobileActionBar />
      <Footer />
    </MotionConfig>
  );
}
