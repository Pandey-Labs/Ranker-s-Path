import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';

export const DemoBooking = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="demo" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-20 bg-brand-600 text-white">
              <h2 className="text-4xl font-bold mb-6">Book a Free Demo Class</h2>
              <p className="text-brand-100 text-lg mb-10">
                Experience our interactive learning platform first-hand. See how India's top educators teach and how we can help you crack your exam.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-brand-200" />
                  </div>
                  <div>
                    <div className="font-bold">Live Interaction</div>
                    <div className="text-sm text-brand-100">Ask questions in real-time</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-brand-200" />
                  </div>
                  <div>
                    <div className="font-bold">Expert Guidance</div>
                    <div className="text-sm text-brand-100">Get a roadmap for your exam</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-brand-200" />
                  </div>
                  <div>
                    <div className="font-bold">Platform Tour</div>
                    <div className="text-sm text-brand-100">Explore all features and tools</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12 lg:p-20">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h3>
                  <p className="text-slate-600">
                    Our counselor will call you within 24 hours to schedule your demo class.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-brand-600 font-bold hover:underline"
                  >
                    Book another session
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Target Exam</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all appearance-none bg-white">
                      <option>UPSC CSE</option>
                      <option>SSC CGL</option>
                      <option>Banking PO</option>
                      <option>Railway RRB</option>
                      <option>JEE / NEET</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Preferred Time Slot</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Morning', 'Afternoon', 'Evening', 'Weekend'].map((slot) => (
                        <label key={slot} className="relative flex items-center justify-center p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-all has-[:checked]:bg-brand-50 has-[:checked]:border-brand-500 has-[:checked]:text-brand-600">
                          <input type="radio" name="slot" className="sr-only" defaultChecked={slot === 'Morning'} />
                          <span className="text-sm font-semibold">{slot}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2"
                  >
                    Book My Free Demo
                    <Send className="w-5 h-5" />
                  </button>
                  
                  <p className="text-center text-xs text-slate-400">
                    By clicking, you agree to our Terms and Privacy Policy.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
