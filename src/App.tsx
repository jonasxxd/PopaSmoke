/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SmokeCanvas } from './components/SmokeCanvas';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { LegacySection } from './components/LegacySection';
import { Discography } from './components/Discography';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';
import { CursorTrail } from './components/CursorTrail';

export default function App() {
  return (
    <div className="min-h-screen">
      <CursorTrail />
      <SmokeCanvas />
      <Navigation />
      
      <main>
        <Hero />
        <LegacySection />
        <Discography />
        <MusicPlayer />
      </main>
      
      <Footer />
    </div>
  );
}
