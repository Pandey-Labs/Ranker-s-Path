import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { label: 'Total Selections', value: '2,500+' },
  { label: 'UPSC AIR 1-100', value: '15' },
  { label: 'SSC Selections', value: '1,200+' },
  { label: 'Banking Selections', value: '800+' },
];

const partners = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPSC_Logo.png/200px-UPSC_Logo.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/SSC_Logo.png/200px-SSC_Logo.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/IBPS_Logo.png/200px-IBPS_Logo.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/SBI_Logo.png/200px-SBI_Logo.png',
];

export const SocialProof = () => {
  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-extrabold text-brand-600 mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((logo, index) => (
            <img 
              key={index} 
              src={logo} 
              alt="Partner Logo" 
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
