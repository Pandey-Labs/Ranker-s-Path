import React from 'react';
import { motion } from 'motion/react';
import { Star, Users } from 'lucide-react';

const educators = [
  {
    name: 'Dr. Siddharth Singh',
    subject: 'UPSC History & Culture',
    exp: '12+ Years',
    students: '50K+',
    image: 'https://i.pravatar.cc/300?u=sid',
  },
  {
    name: 'Anjali Sharma',
    subject: 'Quantitative Aptitude',
    exp: '8+ Years',
    students: '35K+',
    image: 'https://i.pravatar.cc/300?u=anjali',
  },
  {
    name: 'Vikram Aditya',
    subject: 'General Science',
    exp: '10+ Years',
    students: '42K+',
    image: 'https://i.pravatar.cc/300?u=vikram',
  },
  {
    name: 'Meera Deshmukh',
    subject: 'English Comprehension',
    exp: '15+ Years',
    students: '60K+',
    image: 'https://i.pravatar.cc/300?u=meera',
  },
];

export const Educators = () => {
  return (
    <section id="educators" className="py-24 bg-brand-950 text-white overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-4">Learn from India's <span className="text-brand-400">Top Educators</span></h2>
            <p className="text-brand-200 text-lg">
              Our faculty consists of former civil servants, PhD scholars, and subject matter experts who have mentored thousands of successful rankers.
            </p>
          </div>
          <button className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-all font-semibold">
            View All Educators
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {educators.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative mb-6 rounded-2xl overflow-hidden aspect-square">
                <img
                  src={edu.image}
                  alt={edu.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-950 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-yellow-400" />
                    <span className="text-sm font-bold text-white">4.9</span>
                  </div>
                  <div className="flex items-center gap-1 text-white">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-bold">{edu.students}</span>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{edu.name}</h3>
              <p className="text-brand-400 font-medium mb-2">{edu.subject}</p>
              <div className="text-sm text-brand-300">{edu.exp} Experience</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
