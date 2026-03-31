import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Verma',
    exam: 'UPSC CSE 2024 (AIR 42)',
    text: "Ranker's Path was instrumental in my success. The structured polity and history courses by Dr. Siddharth made complex topics incredibly easy to grasp.",
    image: 'https://i.pravatar.cc/150?u=rahul',
  },
  {
    name: 'Priya Singh',
    exam: 'SSC CGL 2024 (Income Tax Inspector)',
    text: "The mock test series here is the closest you'll get to the real exam. The detailed analytics helped me identify my weak spots in Quant and improve rapidly.",
    image: 'https://i.pravatar.cc/150?u=priya',
  },
  {
    name: 'Amit Patel',
    exam: 'SBI PO 2025',
    text: "I was working full-time while preparing. The recorded lectures and offline download feature allowed me to study during my commute. Truly life-changing!",
    image: 'https://i.pravatar.cc/150?u=amit',
  },
  {
    name: 'Sneha Reddy',
    exam: 'NEET 2024 (Score: 695)',
    text: "The doubt-solving sessions are top-notch. I never felt stuck on a biology or physics problem for more than an hour. Highly recommended for NEET aspirants.",
    image: 'https://i.pravatar.cc/150?u=sneha',
  },
];

export const Testimonials = () => {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Success Stories from Our Rankers</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Join thousands of students who have transformed their dreams into reality with Ranker's Path.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-brand-200" />
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-brand-600 text-sm font-semibold">{t.exam}</p>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed italic">"{t.text}"</p>
              <div className="flex gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
