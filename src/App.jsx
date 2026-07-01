import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import DashboardSimulator from './components/DashboardSimulator';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-dark-bg text-gray-100 overflow-hidden cyber-grid">
      {/* Background radial gradient overlay to fade grid */}
      <div className="absolute inset-0 bg-linear-to-b from-dark-bg/50 via-dark-bg/90 to-dark-bg pointer-events-none z-0"></div>
      
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Features />
        <DashboardSimulator />
        <Pricing />
        <Footer />
      </div>
    </div>
  );
}

export default App;
