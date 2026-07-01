import React, { useState } from 'react';
import { Cpu, Send, Github, Twitter, MessageSquare, Heart } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() !== '') {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="border-t border-cyber-purple/10 bg-dark-bg/80 relative z-10 pt-20 pb-10 overflow-hidden">
      {/* Subtle corner light glow */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-cyber-purple/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          
          {/* Logo & Description */}
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <a href="#" className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-cyber-purple/10 border border-cyber-purple/40">
                <Cpu className="w-4 h-4 text-cyber-purple-light" />
              </div>
              <span className="font-heading font-extrabold text-lg text-white">
                SYNAPSE<span className="text-electric-cyan-light glow-text-cyan font-medium">.AI</span>
              </span>
            </a>
            <p className="text-sm text-gray-400 font-sans font-light leading-relaxed max-w-sm">
              The unified intelligence workspace running edge workflows, visual automation systems, and developer-native AI routing.
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              {[
                { icon: Github, href: '#github' },
                { icon: Twitter, href: '#twitter' },
                { icon: MessageSquare, href: '#discord' }
              ].map((social, sIdx) => (
                <a
                  key={sIdx}
                  href={social.href}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-cyber-purple/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:text-white text-gray-400 flex items-center justify-center transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links: Product */}
          <div className="col-span-2 md:col-span-2 flex flex-col gap-4">
            <h5 className="font-heading font-bold text-sm text-white uppercase tracking-wider">Product</h5>
            <ul className="flex flex-col gap-2.5 text-sm font-sans font-light text-gray-400">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#developers" className="hover:text-white transition-colors">Developers</a></li>
              <li><a href="#simulator" className="hover:text-white transition-colors">Simulator</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Links: Resources */}
          <div className="col-span-2 md:col-span-2 flex flex-col gap-4">
            <h5 className="font-heading font-bold text-sm text-white uppercase tracking-wider">Resources</h5>
            <ul className="flex flex-col gap-2.5 text-sm font-sans font-light text-gray-400">
              <li><a href="#docs" className="hover:text-white transition-colors">API Docs</a></li>
              <li><a href="#status" className="hover:text-white transition-colors flex items-center gap-1.5">
                System Status
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </a></li>
              <li><a href="#security" className="hover:text-white transition-colors">Security</a></li>
              <li><a href="#changelog" className="hover:text-white transition-colors">Changelog</a></li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div className="col-span-4 md:col-span-4 flex flex-col gap-4">
            <h5 className="font-heading font-bold text-sm text-white uppercase tracking-wider">Newsletter</h5>
            <p className="text-sm text-gray-400 font-sans font-light leading-relaxed">
              Subscribe to get real-time feature announcements, security patches, and edge release notes.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2 mt-2 w-full">
              <input
                type="email"
                placeholder="Enter email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-dark-card border border-white/10 focus:border-cyber-purple/50 focus:ring-1 focus:ring-cyber-purple/50 outline-none text-white text-sm px-4 py-3 rounded-xl transition-all font-sans"
              />
              <button
                type="submit"
                className="w-12 h-12 rounded-xl bg-cyber-purple hover:bg-cyber-purple-dark text-white flex items-center justify-center transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <span className="text-xs text-emerald-400 font-mono animate-pulse">Subscribed successfully!</span>
            )}
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} Synapse AI Technologies, Inc. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
            <span>for the future</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
