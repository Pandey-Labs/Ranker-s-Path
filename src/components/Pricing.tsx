import React from 'react';
import { motion } from 'motion/react';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Free Plan',
    price: '₹0',
    desc: 'Perfect for getting started with your preparation.',
    features: [
      'Access to Free Live Classes',
      'Limited Practice Questions',
      'Basic Performance Report',
      'Community Support',
    ],
    cta: 'Start Learning Free',
    popular: false,
  },
  {
    name: 'Plus Plan',
    price: '₹999',
    period: '/month',
    desc: 'The complete package for serious aspirants.',
    features: [
      'All Live & Recorded Classes',
      'Unlimited Mock Tests',
      'Daily Practice Papers (DPPs)',
      'Personalized Study Planner',
      'Doubt Solving Support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Premium Plan',
    price: '₹2,499',
    period: '/month',
    desc: 'One-on-one mentorship for top rankers.',
    features: [
      'Everything in Plus Plan',
      '1-on-1 Personal Mentor',
      'Physical Study Material',
      'Interview Preparation',
      'Customized Test Series',
    ],
    cta: 'Get Premium Access',
    popular: false,
  },
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Affordable Plans for Every Student</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Quality education shouldn't be a luxury. Choose a plan that fits your needs and budget.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border transition-all ${
                plan.popular 
                  ? 'bg-white border-brand-500 shadow-2xl shadow-brand-500/10 scale-105 z-10' 
                  : 'bg-white/50 border-slate-200 hover:border-slate-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-600 text-white text-xs font-bold rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold text-slate-900">{plan.price}</span>
                  {plan.period && <span className="text-slate-500">{plan.period}</span>}
                </div>
                <p className="text-slate-600 text-sm">{plan.desc}</p>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-brand-600" />
                    </div>
                    <span className="text-slate-600 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.popular
                    ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-lg shadow-brand-500/20'
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
            <Star className="w-4 h-4 fill-brand-500 text-brand-500" />
            7-Day Money Back Guarantee. No questions asked.
          </p>
        </div>
      </div>
    </section>
  );
};
