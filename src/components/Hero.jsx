import React, { useState, useEffect } from 'react';
import { Play, ArrowRight, Terminal, Bot, GitMerge, Check, Copy } from 'lucide-react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('assistant');
  const [copied, setCopied] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Simulation: Typewriter effect for AI Assistant
  useEffect(() => {
    if (activeTab === 'assistant') {
      setChatMessages([
        { sender: 'user', text: 'Deploy an automated workflow to categorize user support tickets and alert the engineering channel.' }
      ]);
      setIsTyping(true);
      
      const timer = setTimeout(() => {
        setIsTyping(false);
        setChatMessages(prev => [
          ...prev,
          { 
            sender: 'ai', 
            text: 'I have configured the integration: Webhook -> AI Categorizer -> Slack Notifications.',
            details: [
              'Parsed incoming payload structure.',
              'Applied zero-shot classifier model for ticket routing.',
              'Established real-time webhook with Slack API.',
              'Status: Synapse deployed (Production - Active)'
            ]
          }
        ]);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [activeTab]);

  const copyCode = () => {
    navigator.clipboard.writeText(`import { Synapse } from '@synapse-ai/sdk';\n\nconst agent = new Synapse({ apiKey: 'syn_live_...' });\nawait agent.deployWorkflow({\n  trigger: 'webhook_received',\n  process: async (data) => {\n    const category = await agent.classify(data.text);\n    return agent.alertChannel('#eng-alerts', category);\n  }\n});`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyber-purple/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-electric-cyan/15 rounded-full blur-[100px] pointer-events-none animate-float"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        {/* Banner Announcement */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-cyber-purple/30 mb-8 animate-float">
          <span className="flex h-2 w-2 rounded-full bg-electric-cyan animate-pulse"></span>
          <span className="text-xs text-gray-300 font-medium">Synapse v2.0 Platform is Live</span>
          <ArrowRight className="w-3.5 h-3.5 text-electric-cyan-light" />
        </div>

        {/* Heading */}
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-7xl text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
          The Unified Intelligence Layer for{' '}
          <span className="bg-linear-to-r from-electric-cyan-light via-cyber-purple-light to-neon-pink bg-clip-text text-transparent glow-text-purple">
            Teams & Developers
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-sans font-light leading-relaxed">
          Combine powerful autonomous agents, code-native APIs, and drag-and-drop workflows into a single blazing-fast, secure workspace.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#console"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-linear-to-r from-cyber-purple to-cyber-purple-dark text-white font-sans font-bold hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Start Building Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#simulator"
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-panel border border-white/10 text-white hover:border-white/30 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 text-electric-cyan-light fill-electric-cyan-light" />
            Watch Simulator
          </a>
        </div>

        {/* Interactive Console Preview */}
        <div id="console" className="mt-20 max-w-4xl mx-auto glass-panel rounded-2xl border border-cyber-purple/20 overflow-hidden shadow-[0_0_50px_rgba(3,0,20,0.8)]">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 bg-dark-card border-b border-cyber-purple/10 gap-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
              <span className="text-xs text-gray-500 font-mono ml-2">workspace://synapse-dashboard</span>
            </div>
            
            {/* Tabs */}
            <div className="flex bg-dark-bg p-1 rounded-lg border border-white/5">
              <button
                onClick={() => setActiveTab('assistant')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md font-sans text-xs font-semibold transition-all ${
                  activeTab === 'assistant' 
                    ? 'bg-cyber-purple/20 text-cyber-purple-light border border-cyber-purple/30' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                AI Assistant
              </button>
              <button
                onClick={() => setActiveTab('developer')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md font-sans text-xs font-semibold transition-all ${
                  activeTab === 'developer' 
                    ? 'bg-electric-cyan/20 text-electric-cyan-light border border-electric-cyan/30' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Developer API
              </button>
              <button
                onClick={() => setActiveTab('nocode')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-md font-sans text-xs font-semibold transition-all ${
                  activeTab === 'nocode' 
                    ? 'bg-neon-pink/20 text-neon-pink border border-neon-pink/30' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <GitMerge className="w-3.5 h-3.5" />
                Automations
              </button>
            </div>
          </div>

          {/* Console Area */}
          <div className="p-6 bg-dark-bg h-[300px] overflow-y-auto text-left font-mono text-sm leading-relaxed text-gray-300">
            {activeTab === 'assistant' && (
              <div className="flex flex-col gap-4">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-xl p-4 ${
                      msg.sender === 'user' 
                        ? 'bg-cyber-purple/10 border border-cyber-purple/30 text-white' 
                        : 'bg-dark-surface border border-white/5 text-gray-300'
                    }`}>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-[10px] uppercase tracking-wider font-bold ${
                          msg.sender === 'user' ? 'text-cyber-purple-light' : 'text-electric-cyan-light'
                        }`}>
                          {msg.sender === 'user' ? 'You' : 'Synapse AI'}
                        </span>
                      </div>
                      <p>{msg.text}</p>
                      {msg.details && (
                        <ul className="mt-3 space-y-1.5 border-t border-white/5 pt-3 text-xs text-gray-400">
                          {msg.details.map((detail, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <Check className="w-3 h-3 text-electric-cyan-light" />
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <Bot className="w-4 h-4 text-electric-cyan-light animate-bounce" />
                    <span>Synapse is reasoning...</span>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'developer' && (
              <div className="relative h-full flex flex-col justify-between">
                <div className="overflow-x-auto">
                  <pre className="text-xs text-gray-400">
                    <span className="text-pink-500">import</span> {'{ Synapse }'} <span className="text-pink-500">from</span> <span className="text-green-400">'@synapse-ai/sdk'</span>;<br /><br />
                    <span className="text-purple-400">const</span> agent = <span className="text-blue-400">new</span> <span className="text-yellow-400">Synapse</span>({'{'} apiKey: <span className="text-green-400">'syn_live_...'</span> {'}'});<br />
                    <span className="text-pink-500">await</span> agent.<span className="text-blue-400">deployWorkflow</span>({'{'}<br />
                    &nbsp;&nbsp;trigger: <span className="text-green-400">'webhook_received'</span>,<br />
                    &nbsp;&nbsp;process: <span className="text-pink-500">async</span> (data) =&gt; {'{'}<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">const</span> category = <span className="text-pink-500">await</span> agent.<span className="text-blue-400">classify</span>(data.text);<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-500">return</span> agent.<span className="text-blue-400">alertChannel</span>(<span className="text-green-400">'#eng-alerts'</span>, category);<br />
                    &nbsp;&nbsp;{'}'}<br />
                    {'})'};
                  </pre>
                </div>
                <div className="mt-4 flex justify-between items-center border-t border-white/5 pt-4">
                  <span className="text-xs text-gray-500">Run endpoints seamlessly in global edge runtimes.</span>
                  <button
                    onClick={copyCode}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 text-white text-xs border border-white/10 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Code
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'nocode' && (
              <div className="relative h-full flex flex-col justify-between overflow-x-auto">
                <div className="flex items-center justify-center gap-4 py-8 min-w-[500px]">
                  {/* Webhook Card */}
                  <div className="glass-panel border border-cyber-purple/30 px-4 py-3 rounded-lg flex flex-col gap-1 items-center animate-float">
                    <span className="text-[10px] text-cyber-purple-light font-bold">TRIGGER</span>
                    <span className="text-xs font-semibold text-white">Webhook Received</span>
                  </div>

                  <div className="w-12 h-0.5 bg-linear-to-r from-cyber-purple to-electric-cyan"></div>

                  {/* AI Card */}
                  <div className="glass-panel border border-electric-cyan/40 px-4 py-3 rounded-lg flex flex-col gap-1 items-center shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    <span className="text-[10px] text-electric-cyan-light font-bold">PROCESSOR</span>
                    <span className="text-xs font-semibold text-white">AI Classifier Model</span>
                  </div>

                  <div className="w-12 h-0.5 bg-linear-to-r from-electric-cyan to-neon-pink"></div>

                  {/* Slack Alert */}
                  <div className="glass-panel border border-neon-pink/40 px-4 py-3 rounded-lg flex flex-col gap-1 items-center">
                    <span className="text-[10px] text-neon-pink font-bold">ACTION</span>
                    <span className="text-xs font-semibold text-white">Slack Notification</span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-white/5 pt-4 text-xs text-gray-500">
                  <span>Connect apps visually. Synapse generates the integrations automatically.</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">Active</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
