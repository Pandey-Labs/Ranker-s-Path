import React from 'react';
import { motion } from 'motion/react';
import { Video, Book, Layout, MessageSquare, Smartphone, Download, BarChart3, Zap } from 'lucide-react';

const features = [
  {
    title: 'Live Interactive Classes',
    desc: 'Real-time learning with top educators and instant doubt clearing.',
    icon: <Video className="w-6 h-6" />,
  },
  {
    title: 'Structured Courses',
    desc: 'Syllabus-oriented planning to ensure you never miss a topic.',
    icon: <Layout className="w-6 h-6" />,
  },
  {
    title: 'Mock Tests & Analytics',
    desc: 'Detailed performance reports to track your progress and rank.',
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    title: 'Doubt Solving',
    desc: 'Dedicated sessions to clear every single query you have.',
    icon: <MessageSquare className="w-6 h-6" />,
  },
  {
    title: 'Mobile App Access',
    desc: 'Learn on the go with our top-rated Android and iOS apps.',
    icon: <Smartphone className="w-6 h-6" />,
  },
  {
    title: 'Offline Downloads',
    desc: 'Save your data. Download lectures and watch them anytime.',
    icon: <Download className="w-6 h-6" />,
  },
  {
    title: 'Daily Practice (DPPs)',
    desc: 'Curated questions after every class to solidify learning.',
    icon: <Book className="w-6 h-6" />,
  },
  {
    title: 'Smart Recommendations',
    desc: 'AI-driven suggestions based on your learning patterns.',
    icon: <Zap className="w-6 h-6" />,
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Everything You Need to <span className="text-brand-600">Rank #1</span>
            </h2>
            <p className="text-lg text-slate-600 mb-10">
              We've combined expert teaching with cutting-edge technology to create the ultimate learning ecosystem.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex gap-4"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{feature.title}</h4>
                    <p className="text-sm text-slate-500 leading-tight">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-brand-600 overflow-hidden relative group">
              <img
                src="https://picsum.photos/seed/app/800/800"
                alt="App Mockup"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-brand-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 glass-card p-6 rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center text-white font-bold">RP</div>
                  <div>
                    <div className="font-bold">Ranker's Path Mobile</div>
                    <div className="text-xs text-slate-500">Learn anywhere, anytime</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-24 bg-slate-900 rounded flex items-center justify-center text-[10px] text-white font-medium">Google Play</div>
                  <div className="h-8 w-24 bg-slate-900 rounded flex items-center justify-center text-[10px] text-white font-medium">App Store</div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-200 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-200 rounded-full blur-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};
