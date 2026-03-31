import React from 'react';
import { motion } from 'motion/react';
import { Star, Clock, User } from 'lucide-react';

const courses = [
  {
    title: 'UPSC CSE 2026: Comprehensive Foundation Batch',
    instructor: 'Dr. Siddharth Singh',
    duration: '18 Months',
    rating: 4.9,
    reviews: '12K',
    price: '₹14,999',
    image: 'https://picsum.photos/seed/upsc/400/250',
  },
  {
    title: 'SSC CGL Tier 1 & 2: Complete Quant Mastery',
    instructor: 'Anjali Sharma',
    duration: '6 Months',
    rating: 4.8,
    reviews: '8K',
    price: '₹4,999',
    image: 'https://picsum.photos/seed/ssc/400/250',
  },
  {
    title: 'Banking Awareness & Economy Special',
    instructor: 'Vikram Aditya',
    duration: '4 Months',
    rating: 4.7,
    reviews: '5K',
    price: '₹2,999',
    image: 'https://picsum.photos/seed/bank/400/250',
  },
];

export const CoursePreview = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Popular Courses</h2>
            <p className="text-lg text-slate-600 max-w-xl">
              Start your preparation with our most-enrolled batches led by expert mentors.
            </p>
          </div>
          <button className="text-brand-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Explore All Courses →
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-2xl transition-all group"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-brand-600">
                  Bestseller
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-yellow-500" />
                    <span className="text-sm font-bold">{course.rating}</span>
                  </div>
                  <span className="text-slate-400 text-sm">({course.reviews} reviews)</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2 min-h-[3.5rem]">
                  {course.title}
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <User className="w-4 h-4" />
                    <span>{course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <div className="text-2xl font-bold text-slate-900">{course.price}</div>
                  <button className="px-4 py-2 bg-brand-50 text-brand-600 font-bold rounded-lg hover:bg-brand-600 hover:text-white transition-all">
                    Enroll Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
