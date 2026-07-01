import React from 'react';
import { Bot, Code2, Workflow, Users, Shield, Zap, Sparkles, Globe } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: Bot,
      title: 'Autonomous Agents',
      description: 'Deploy context-aware AI agents that analyze logs, manage deployments, and auto-correct errors on the fly.',
      color: 'purple',
      badge: 'Popular',
      glowClass: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:border-cyber-purple/40',
      iconClass: 'text-cyber-purple-light bg-cyber-purple/10 border-cyber-purple/20'
    },
    {
      icon: Code2,
      title: 'Developer SDK & APIs',
      description: 'Write type-safe serverless endpoints, interface with edge databases, and deploy with zero cold starts.',
      color: 'cyan',
      badge: 'Edge Native',
      glowClass: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] hover:border-electric-cyan/40',
      iconClass: 'text-electric-cyan-light bg-electric-cyan/10 border-electric-cyan/20'
    },
    {
      icon: Workflow,
      title: 'Visual Workflow Builder',
      description: 'Connect application webhooks, databases, and APIs visually. No complex config or scripting required.',
      color: 'pink',
      badge: 'No-Code',
      glowClass: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.25)] hover:border-neon-pink/40',
      iconClass: 'text-neon-pink bg-neon-pink/10 border-neon-pink/20'
    },
    {
      icon: Users,
      title: 'Multiplayer Workspace',
      description: 'Collaborate in real-time with your team. Synapse synchronizes state, cursors, and logs instantly.',
      color: 'blue',
      badge: 'Real-time',
      glowClass: 'hover:shadow-[0_0_30px_rgba(30,27,75,0.4)] hover:border-indigo-500/40',
      iconClass: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-dark-bg/50">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-electric-cyan/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">
            Engineered for the{' '}
            <span className="bg-linear-to-r from-electric-cyan-light to-cyber-purple-light bg-clip-text text-transparent">
              Modern Enterprise Stack
            </span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light text-base md:text-lg">
            Stop stitching services together. Synapse integrates the entire product development lifecycle into a high-performance workspace.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featureList.map((feat, index) => (
            <div
              key={index}
              className={`glass-panel p-8 rounded-2xl border border-white/5 transition-all duration-500 flex flex-col justify-between ${feat.glowClass} group`}
            >
              <div>
                {/* Icon & Badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${feat.iconClass}`}>
                    <feat.icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400">
                    {feat.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-heading font-bold text-xl md:text-2xl text-white mb-3 group-hover:text-white transition-colors duration-300">
                  {feat.title}
                </h3>
                <p className="text-gray-400 font-sans font-light text-sm md:text-base leading-relaxed mb-8">
                  {feat.description}
                </p>
              </div>

              {/* Card Footer detail */}
              <div className="flex items-center gap-2 text-xs text-gray-500 font-mono border-t border-white/5 pt-4 group-hover:text-gray-300 transition-colors duration-300">
                <Sparkles className="w-3.5 h-3.5 text-electric-cyan-light" />
                <span>Zero configuration required</span>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary Info Rows */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-cyber-purple/10 pt-16">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Zap className="w-5 h-5 text-electric-cyan-light" />
              <h4>Instant Edge Deploys</h4>
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              Global deployment to 150+ edge checkpoints in under 200ms.
            </p>
          </div>
          
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Shield className="w-5 h-5 text-cyber-purple-light" />
              <h4>End-to-End Encryption</h4>
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              Your code, data payloads, and keys are secure under SOC2 Type II compliance.
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-center gap-2 text-white font-semibold mb-2">
              <Globe className="w-5 h-5 text-pink-400" />
              <h4>Unlimited Scalability</h4>
            </div>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              Automatically scales from solo hobby developers to hundreds of millions of requests.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
