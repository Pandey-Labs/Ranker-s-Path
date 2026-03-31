import React from 'react';
import { motion } from 'motion/react';
import { UserPlus, Search, BookOpen, Video, FileText, BarChart, Target } from 'lucide-react';

const steps = [
  {
    title: 'Sign Up',
    desc: 'Create your free account in seconds.',
    icon: <UserPlus className="w-6 h-6" />,
  },
  {
    title: 'Choose Exam',
    desc: 'Select your target competitive exam.',
    icon: <Search className="w-6 h-6" />,
  },
  {
    title: 'Follow Course',
    desc: 'Get a structured learning path.',
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: 'Live Classes',
    desc: 'Attend interactive live sessions.',
    icon: <Video className="w-6 h-6" />,
  },
  {
    title: 'Practice Tests',
    desc: 'Solve mock tests and DPPs.',
    icon: <FileText className="w-6 h-6" />,
  },
  {
    title: 'Track Growth',
    desc: 'Analyze your performance daily.',
    icon: <BarChart className="w-6 h-6" />,
  },
  {
    title: 'Crack Exam',
    desc: 'Achieve your dream rank!',
    icon: <Target className="w-6 h-6" />,
  },
];

export const LearningJourney = () => {
  return (
    <section className="py-24 bg-brand-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Your Journey to <span className="text-brand-600">Rank #1</span></h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A proven 7-step framework that has helped thousands of students clear India's toughest exams.
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-brand-200 -translate-y-1/2 -z-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-white border-4 border-brand-100 flex items-center justify-center text-brand-600 mb-6 shadow-lg group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                  {step.icon}
                </div>
                <div className="lg:h-24">
                  <h4 className="font-bold text-slate-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-slate-500 leading-tight">{step.desc}</p>
                </div>
                <div className="mt-4 lg:hidden w-px h-8 bg-brand-200 last:hidden" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
