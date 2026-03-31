import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Exams } from './components/Exams';
import { Features } from './components/Features';
import { Educators } from './components/Educators';
import { LearningJourney } from './components/LearningJourney';
import { CoursePreview } from './components/CoursePreview';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FinalCTA } from './components/FinalCTA';
import { DemoBooking } from './components/DemoBooking';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Exams />
        <LearningJourney />
        <Features />
        <Educators />
        <CoursePreview />
        <Pricing />
        <Testimonials />
        <DemoBooking />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
