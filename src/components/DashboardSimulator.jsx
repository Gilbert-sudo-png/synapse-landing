import React, { useState, useEffect } from 'react';
import { Sliders, Cpu, Cloud, HelpCircle, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function DashboardSimulator() {
  const [requests, setRequests] = useState(500000); // 10k to 10M
  const [workflows, setWorkflows] = useState(15); // 1 to 100
  const [teamSize, setTeamSize] = useState(5); // 1 to 50

  const [costSaved, setCostSaved] = useState(0);
  const [hoursSaved, setHoursSaved] = useState(0);
  const [multiplier, setMultiplier] = useState(1.0);

  useEffect(() => {
    // Math to compute real-time estimations
    const computedCost = Math.round((requests * 0.000018) + (workflows * 12.5) + (teamSize * 15));
    const computedHours = Math.round(((requests * 0.035) + (workflows * 4)) / 60); // minutes converted to hours
    const computedMultiplier = parseFloat((1.2 + (workflows * 0.05) + (teamSize * 0.02)).toFixed(1));

    setCostSaved(computedCost);
    setHoursSaved(computedHours);
    setMultiplier(computedMultiplier > 8.5 ? 8.5 : computedMultiplier);
  }, [requests, workflows, teamSize]);

  // Format big numbers
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'k';
    return num;
  };

  // Generate SVG path for mock chart based on inputs
  const getGraphPath = () => {
    const scaleY = (requests / 10000000) * 80;
    const peak = 120 - scaleY;
    const mid = peak + 20;
    return `M 20 120 Q 150 ${mid} 280 ${peak}`;
  };

  return (
    <section id="simulator" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-electric-cyan/10 border border-electric-cyan/20 text-electric-cyan-light text-xs font-semibold font-mono mb-4">
            <TrendingUp className="w-3.5 h-3.5" />
            ROI CALCULATOR
          </div>
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">
            Estimate Your{' '}
            <span className="bg-linear-to-r from-cyber-purple-light to-electric-cyan-light bg-clip-text text-transparent glow-text-purple">
              Savings & Velocity
            </span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light text-base md:text-lg">
            Drag the sliders below to see how Synapse optimizes cloud budgets, developer hours, and overall team delivery velocity.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Sliders Console */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-white/5 flex flex-col justify-between gap-8">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-2">
              <span className="font-heading font-bold text-lg text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-electric-cyan-light" />
                Parameters
              </span>
              <span className="text-xs font-mono text-gray-500">Live Simulation</span>
            </div>

            {/* Slider 1 */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-gray-300">Monthly API Requests</span>
                <span className="font-mono text-electric-cyan-light font-bold text-base">
                  {formatNumber(requests)}
                </span>
              </div>
              <input
                type="range"
                min="10000"
                max="10000000"
                step="10000"
                value={requests}
                onChange={(e) => setRequests(Number(e.target.value))}
                className="w-full h-1.5 bg-dark-bg rounded-lg appearance-none cursor-pointer accent-electric-cyan"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>10k</span>
                <span>5M</span>
                <span>10M</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-gray-300">Active Automations</span>
                <span className="font-mono text-cyber-purple-light font-bold text-base">
                  {workflows}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                step="1"
                value={workflows}
                onChange={(e) => setWorkflows(Number(e.target.value))}
                className="w-full h-1.5 bg-dark-bg rounded-lg appearance-none cursor-pointer accent-cyber-purple"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>1 workflow</span>
                <span>50</span>
                <span>100</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center text-sm">
                <span className="font-semibold text-gray-300">Team Size</span>
                <span className="font-mono text-pink-400 font-bold text-base">
                  {teamSize} members
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-1.5 bg-dark-bg rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                <span>1 person</span>
                <span>25</span>
                <span>50</span>
              </div>
            </div>
          </div>

          {/* Outputs Panel */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {/* Card 1: Estimated Savings */}
            <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden flex-1 flex flex-col justify-between group hover:border-cyber-purple/35 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-purple/10 rounded-full blur-2xl pointer-events-none"></div>
              <div>
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block mb-1">
                  Est. Cloud Savings
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-heading font-extrabold text-white glow-text-purple">
                    ${costSaved.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-500 font-mono">/ month</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold mt-4 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md w-fit">
                <ArrowUpRight className="w-3.5 h-3.5" />
                -24% Cloud Overhead
              </div>
            </div>

            {/* Card 2: Developer Time Saved */}
            <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden flex-1 flex flex-col justify-between group hover:border-electric-cyan/35 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-electric-cyan/10 rounded-full blur-2xl pointer-events-none"></div>
              <div>
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block mb-1">
                  Engineering Time Freed
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-heading font-extrabold text-white glow-text-cyan">
                    {hoursSaved} hrs
                  </span>
                  <span className="text-xs text-gray-500 font-mono">/ month</span>
                </div>
              </div>
              <div className="text-xs text-gray-400 mt-4 flex items-center gap-1">
                <Cloud className="w-3.5 h-3.5 text-electric-cyan-light" />
                <span>Equivalent to automated pipeline maintenance.</span>
              </div>
            </div>

            {/* Card 3: Productivity Multiplier */}
            <div className="glass-panel p-6 rounded-xl border border-white/5 relative overflow-hidden flex-1 flex flex-col justify-between group hover:border-pink-500/35 transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl pointer-events-none"></div>
              <div>
                <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block mb-1">
                  Delivery Velocity
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-heading font-extrabold text-white">
                    {multiplier}x
                  </span>
                  <span className="text-xs text-gray-500 font-mono">faster iterations</span>
                </div>
              </div>
              <div className="text-xs text-pink-400 font-mono font-bold mt-4 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>Dynamic edge caching active</span>
              </div>
            </div>
          </div>

        </div>

        {/* Live SVG Graph & Terminal Metrics */}
        <div className="mt-8 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Chart Graphic */}
          <div className="w-full md:w-auto flex-1 flex flex-col justify-center">
            <span className="text-xs font-mono text-gray-500 mb-2 block">Optimized Performance Curve</span>
            <div className="h-32 bg-dark-bg rounded-lg relative overflow-hidden border border-white/5 flex items-end">
              {/* Grid Background */}
              <div className="absolute inset-0 cyber-grid opacity-20"></div>
              {/* Live Drawing SVG Line */}
              <svg className="w-full h-full absolute inset-0">
                <path
                  d={getGraphPath()}
                  fill="none"
                  stroke="url(#neon-grad)"
                  strokeWidth="3"
                  className="transition-all duration-300"
                />
                <defs>
                  <linearGradient id="neon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute bottom-2 right-4 flex items-center gap-1.5 text-[10px] text-gray-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-electric-cyan animate-ping"></span>
                <span>ACTIVE SIMULATION ROUTE</span>
              </div>
            </div>
          </div>

          {/* Micro Logs Terminal */}
          <div className="w-full md:w-72 bg-dark-bg p-4 rounded-lg border border-white/5 text-left font-mono text-xs flex flex-col gap-1.5">
            <div className="text-[10px] text-gray-500 font-bold border-b border-white/5 pb-1 mb-1">SYNAPSE EDGE DIAGNOSTICS</div>
            <div className="text-emerald-400 flex justify-between"><span>SYS_STATUS:</span> <span>[ OK ]</span></div>
            <div className="text-electric-cyan-light flex justify-between"><span>EDGE_LATENCY:</span> <span>18ms</span></div>
            <div className="text-cyber-purple-light flex justify-between"><span>MEM_REDUCTION:</span> <span>-45%</span></div>
          </div>
        </div>

      </div>
    </section>
  );
}
