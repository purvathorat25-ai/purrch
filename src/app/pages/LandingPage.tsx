import React from 'react';
import { Navbar } from '@/app/components/Navbar';
import { Hero } from '@/app/components/Hero';
import { CatMarquee } from '@/app/components/CatMarquee';
import { Benefits } from '@/app/components/Benefits';
import { ProductShowcase } from '@/app/components/ProductShowcase';
import { Lifestyle } from '@/app/components/Lifestyle';
import { About } from '@/app/components/About';
import { Footer } from '@/app/components/Footer';
import { GradientBackground } from '@/app/components/GradientBackground';

export function LandingPage() {
  return (
    <div className="min-h-screen font-sans text-purple-950 selection:bg-fuchsia-100 selection:text-fuchsia-900" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      <GradientBackground />
      <Navbar />
      <main>
        <Hero />
        <CatMarquee />
        <Benefits />
        <ProductShowcase />
        <section id="memes">
          <Lifestyle />
        </section>
        <About />
      </main>
      <Footer />
    </div>
  );
}
