import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, ShieldCheck, TrendingUp, Landmark, Train, GraduationCap } from 'lucide-react';

const exams = [
  {
    id: 'upsc',
    name: 'UPSC CSE',
    icon: <Landmark className="w-8 h-8" />,
    description: 'Civil Services Examination for IAS, IPS, and more.',
    color: 'bg-blue-50 text-blue-600 border-blue-100',
  },
  {
    id: 'ssc',
    name: 'SSC Exams',
    icon: <TrendingUp className="w-8 h-8" />,
    description: 'CGL, CHSL, and other staff selection exams.',
    color: 'bg-purple-50 text-purple-600 border-purple-100',
  },
  {
    id: 'banking',
    name: 'Banking',
    icon: <ShieldCheck className="w-8 h-8" />,
    description: 'IBPS PO, SBI Clerk, and RBI Grade B preparation.',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  },
  {
    id: 'railway',
    name: 'Railway',
    icon: <Train className="w-8 h-8" />,
    description: 'RRB NTPC, Group D, and other railway exams.',
    color: 'bg-orange-50 text-orange-600 border-orange-100',
  },
  {
    id: 'jee-neet',
    name: 'JEE / NEET',
    icon: <GraduationCap className="w-8 h-8" />,
    description: 'Top engineering and medical entrance exams.',
    color: 'bg-rose-50 text-rose-600 border-rose-100',
  },
  {
    id: 'state',
    name: 'State Exams',
    icon: <BookOpen className="w-8 h-8" />,
    description: 'PCS and other state-level competitive exams.',
    color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  },
];

export const Exams = () => {
  return (
    <section id="exams" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Path to Success</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Select your target exam and get access to specialized courses designed by experts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {exams.map((exam, index) => (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/5 transition-all cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 border ${exam.color} group-hover:scale-110 transition-transform`}>
                {exam.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">{exam.name}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {exam.description}
              </p>
              <div className="flex items-center text-brand-600 font-semibold group-hover:gap-2 transition-all">
                View Courses
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
