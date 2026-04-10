import React from 'react';
import { Users, Award, Briefcase, Zap } from 'lucide-react';

const Features = () => {
  return (
    <section id="features" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-sm font-bold text-brand-400 tracking-wide uppercase mb-3">Why Sai Academy?</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">An Ecosystem Built for Your Growth</h3>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed">
              We don't just teach code, we build careers. Our holistic approach ensures you have the technical skills, the portfolio, and the connections to succeed in the tech industry.
            </p>

            <ul className="space-y-6">
              {[
                { icon: <Users className="text-brand-400 w-6 h-6" />, title: "1-on-1 Mentorship", desc: "Get personalized guidance from FAANG engineers who have been in your shoes before." },
                { icon: <Briefcase className="text-blue-400 w-6 h-6" />, title: "Interview Prep & Placement", desc: "Mock interviews, resume reviews, and direct referrals to top tech companies." },
                { icon: <Zap className="text-yellow-400 w-6 h-6" />, title: "Real-world Projects", desc: "Build industry-grade applications that solve real problems, not just generic tutorials." },
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="mt-1 bg-slate-800 p-2.5 rounded-lg border border-slate-700 h-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 lg:p-12 shadow-2xl">
              <div className="mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-500/20 text-brand-400 mb-6">
                  <Award className="w-8 h-8" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Ready to start your journey?</h4>
                <p className="text-slate-400">Join thousands of successful alumni who have transformed their careers through Sai Academy.</p>
              </div>
              
              <form className="space-y-4">
                <div>
                  <label className="sr-only">Full Name</label>
                  <input type="text" placeholder="Your Full Name" className="w-full px-5 py-4 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-white placeholder-slate-500" />
                </div>
                <div>
                  <label className="sr-only">Email Address</label>
                  <input type="email" placeholder="Email Address" className="w-full px-5 py-4 bg-slate-900 border border-slate-700 rounded-xl focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 text-white placeholder-slate-500" />
                </div>
                <button type="button" className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl shadow-lg transition-colors duration-300">
                  Request Info Packet
                </button>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Features;
