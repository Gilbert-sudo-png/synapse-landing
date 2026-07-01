import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Cpu, Layers, Activity } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-4 glass-panel border-b border-cyber-purple/20' 
        : 'py-6 bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 flex items-center justify-center rounded-lg bg-cyber-purple/10 border border-cyber-purple/40 group-hover:border-electric-cyan/60 transition-colors duration-300">
            <Cpu className="w-5 h-5 text-cyber-purple-light group-hover:text-electric-cyan-light transition-colors duration-300" />
            <div className="absolute inset-0 rounded-lg bg-cyber-purple/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
          <span className="font-heading font-extrabold text-xl tracking-tight text-white">
            SYNAPSE<span className="text-electric-cyan-light glow-text-cyan font-medium">.AI</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'Developers', 'Simulator', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-sans font-medium text-sm text-gray-300 hover:text-white transition-colors duration-300 relative py-1 group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-electric-cyan-light group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
          <a
            href="#console"
            className="relative inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-cyber-purple/20 border border-cyber-purple/50 text-white font-sans text-sm font-semibold hover:border-electric-cyan/60 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300"
          >
            <Terminal className="w-4 h-4 text-electric-cyan-light" />
            Launch Console
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-panel border-b border-cyber-purple/20 py-6 px-6 flex flex-col gap-4 animate-fade-in">
          {['Features', 'Developers', 'Simulator', 'Pricing'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="font-sans font-medium text-base text-gray-300 hover:text-white transition-colors py-2 border-b border-white/5"
            >
              {item}
            </a>
          ))}
          <a
            href="#console"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 mt-2 rounded-lg bg-cyber-purple/30 border border-cyber-purple/50 text-white font-semibold"
          >
            <Terminal className="w-4 h-4 text-electric-cyan-light" />
            Launch Console
          </a>
        </div>
      )}
    </nav>
  );
}
