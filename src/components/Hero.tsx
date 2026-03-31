import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Play, Users, Star, Award } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-indigo-100/50 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-brand-600 animate-pulse" />
              Next Batch Starts in 2 Days!
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              Crack Your Dream Exam with <span className="gradient-text">India's Top Educators</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
              Live classes, structured courses, and test series designed for rankers. Join 10,000+ students already on their path to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="btn-primary flex items-center justify-center gap-2 group">
                Start Learning Free
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary flex items-center justify-center gap-2">
                <Play className="w-5 h-5 fill-brand-600" />
                Book Demo Class
              </button>
            </div>

            <div className="flex flex-wrap gap-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">10K+</div>
                  <div className="text-sm text-slate-500">Active Students</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                  <Star className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">4.9/5</div>
                  <div className="text-sm text-slate-500">Average Rating</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-brand-50 flex items-center justify-center text-brand-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">500+</div>
                  <div className="text-sm text-slate-500">Selections in 2025</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://picsum.photos/seed/education/800/600"
                alt="Student studying"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-900/40 to-transparent" />
            </div>
            
            {/* Floating UI Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 z-20 glass-card p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold">Live Now</div>
                <div className="text-xs text-slate-500">UPSC Polity Batch</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -left-6 z-20 glass-card p-4 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold">New Mock Test</div>
                <div className="text-xs text-slate-500">SSC CGL Tier 1</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
