import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, CheckCircle2 } from 'lucide-react';

export const FinalCTA = () => {
  return (
    <section className="py-24 bg-brand-600 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-950/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
              Start Your Journey to <br />Rank #1 Today
            </h2>
            <p className="text-xl text-brand-100 mb-10 max-w-lg">
              Don't wait for the perfect moment. Create it. Join Ranker's Path and get the edge you need to crack your dream exam.
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-brand-200" />
                <span className="text-lg font-medium">Free Demo Classes Available</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-brand-200" />
                <span className="text-lg font-medium">24/7 Doubt Support</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-brand-200" />
                <span className="text-lg font-medium">New Batches Starting Every Monday</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-4 bg-white text-brand-600 font-bold rounded-xl hover:bg-brand-50 transition-all shadow-xl active:scale-95">
                Start Learning Free
              </button>
              <button className="px-10 py-4 bg-brand-700 text-white border border-brand-500 font-bold rounded-xl hover:bg-brand-800 transition-all active:scale-95">
                Book Demo Class
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <div className="bg-slate-900 p-8 rounded-[3rem] border-8 border-slate-800 shadow-2xl max-w-sm mx-auto">
                <div className="aspect-[9/19] bg-white rounded-[2rem] overflow-hidden relative">
                  <img
                    src="https://picsum.photos/seed/mobile/400/800"
                    alt="App Interface"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-900/60 to-transparent" />
                  <div className="absolute bottom-8 left-0 right-0 text-center text-white px-6">
                    <div className="text-2xl font-bold mb-2">Ranker's Path</div>
                    <div className="text-sm opacity-80">Your exam prep, simplified.</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Floating Badges */}
            <div className="absolute top-1/4 -left-12 glass-card p-4 rounded-2xl animate-bounce">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center text-white">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div className="text-slate-900">
                  <div className="text-xs font-bold">4.9/5 Rating</div>
                  <div className="text-[10px] text-slate-500">on Play Store</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
