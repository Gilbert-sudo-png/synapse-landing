import React, { useState } from 'react';
import { Check, Info, HelpCircle, ShieldCheck } from 'lucide-react';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' or 'yearly'

  const plans = [
    {
      name: 'Developer',
      price: billingPeriod === 'monthly' ? 0 : 0,
      description: 'Ideal for building prototypes, learning, and small personal projects.',
      features: [
        '10,000 requests / month',
        'Basic AI Assistant routing',
        '5 active visual automations',
        '1 developer workspace',
        'Community forum support'
      ],
      cta: 'Start Free Sandbox',
      popular: false,
      borderClass: 'border-white/5',
      glowClass: 'hover:border-white/20'
    },
    {
      name: 'Startup',
      price: billingPeriod === 'monthly' ? 49 : 39,
      description: 'Perfect for growing startups and agile product development teams.',
      features: [
        '1,000,000 requests / month',
        'Advanced autonomous agents',
        'Unlimited visual automations',
        'Up to 10 team member seats',
        'Standard Slack priority support',
        'Custom API key management'
      ],
      cta: 'Deploy Startup Tier',
      popular: true,
      borderClass: 'border-cyber-purple/50 shadow-[0_0_30px_rgba(168,85,247,0.15)]',
      glowClass: 'hover:shadow-[0_0_35px_rgba(168,85,247,0.3)] hover:border-cyber-purple'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Tailored specifically for critical mission-scale workloads and SLAs.',
      features: [
        'Unlimited global requests',
        'Dedicated agent server instances',
        'Fine-tuned custom models',
        'Unlimited team members',
        '24/7 dedicated telephone support',
        'SOC2 audit compliance logs'
      ],
      cta: 'Contact Sales',
      popular: false,
      borderClass: 'border-white/5',
      glowClass: 'hover:border-white/20'
    }
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-dark-bg/30">
      {/* Glow effects */}
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-cyber-purple/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">
            Simple, Transparent{' '}
            <span className="bg-linear-to-r from-electric-cyan-light to-cyber-purple-light bg-clip-text text-transparent">
              Pricing Options
            </span>
          </h2>
          <p className="mt-4 text-gray-400 font-sans font-light text-base md:text-lg">
            Choose the workspace scale that fits your pipeline. Upgrade, downgrade, or cancel at any time.
          </p>

          {/* Billing Switch */}
          <div className="mt-10 flex items-center gap-4 bg-dark-card p-1.5 rounded-full border border-white/5">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2.5 rounded-full font-sans text-sm font-semibold transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-cyber-purple text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2.5 rounded-full font-sans text-sm font-semibold transition-all flex items-center gap-1.5 ${
                billingPeriod === 'yearly'
                  ? 'bg-cyber-purple text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="text-[10px] bg-electric-cyan-light/20 text-electric-cyan-light px-2 py-0.5 rounded-full border border-electric-cyan/30 animate-pulse font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`glass-panel p-8 rounded-2xl border transition-all duration-300 flex flex-col justify-between relative ${plan.borderClass} ${plan.glowClass} ${
                plan.popular ? 'scale-100 md:scale-[1.03] z-10' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-linear-to-r from-electric-cyan to-cyber-purple text-white text-[10px] font-bold font-mono tracking-widest uppercase py-1 px-4 rounded-full border border-cyber-purple shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                  RECOMMENDED
                </div>
              )}

              <div>
                {/* Plan Metadata */}
                <h3 className="font-heading font-bold text-2xl text-white mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-400 font-light min-h-[48px] mb-6">{plan.description}</p>
                
                {/* Cost */}
                <div className="flex items-baseline gap-1 mb-8 border-b border-white/5 pb-6">
                  {typeof plan.price === 'number' ? (
                    <>
                      <span className="text-gray-400 font-sans text-xl font-medium">$</span>
                      <span className="text-4xl md:text-5xl font-heading font-extrabold text-white">
                        {plan.price}
                      </span>
                      <span className="text-gray-500 font-mono text-sm">/ month</span>
                    </>
                  ) : (
                    <span className="text-3xl md:text-4xl font-heading font-extrabold text-white">
                      {plan.price}
                    </span>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? 'text-electric-cyan-light' : 'text-gray-400'}`} />
                      <span className="font-sans font-light">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call To Action Button */}
              <button
                className={`w-full py-4 rounded-xl font-sans font-bold text-sm transition-all duration-300 ${
                  plan.popular
                    ? 'bg-linear-to-r from-cyber-purple to-cyber-purple-dark text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-[1.02]'
                    : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* SLA and Compliance Section */}
        <div className="mt-16 glass-panel rounded-2xl border border-white/5 p-6 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6 justify-between text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 border border-electric-cyan/20 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-electric-cyan-light" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Enterprise Grade Security Protocols</h4>
              <p className="text-xs text-gray-400 font-light mt-0.5">Custom data-handling pipelines with AES-256 state encryption and ISO standards.</p>
            </div>
          </div>
          <a href="#sales" className="text-xs font-mono font-bold text-cyber-purple-light hover:text-white transition-colors py-2 border-b border-cyber-purple/30">
            Read Security Docs &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
