import {MotionConfig} from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Music from './components/Music';
import Gallery from './components/Gallery';
import Videos from './components/Videos';
import Journey from './components/Journey';
import Live from './components/Live';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090909] text-[#F2EEE7]">
        <a
          href="#music"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#A9825C] focus:text-[#090909] focus:text-xs"
        >
          Skip to Music
        </a>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Music />
          <Gallery />
          <Videos />
          <Journey />
          <Live />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
