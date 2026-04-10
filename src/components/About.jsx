import React from 'react';
import { Target, Lightbulb, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            {/* Image Placeholder */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] bg-slate-100 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-blue-600/20 mix-blend-multiply"></div>
              {/* Optional: we can use a real image here if available */}
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Students collaborating" className="object-cover w-full h-full" />
              
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl w-48 hidden md:block">
                <div className="text-4xl font-extrabold text-brand-600 mb-1">10+</div>
                <div className="text-sm font-semibold text-slate-600">Years of Shaping Careers</div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-brand-600 tracking-wide uppercase mb-3">About Us</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Pioneering the Next Era of Tech Education</h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Sai Academy was founded with a singular mission: to bridge the gap between traditional education and industry requirements. We believe that coding is not just about syntax, but about solving real-world problems sequentially and creatively.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-brand-50 p-3 rounded-xl">
                  <Target className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h4>
                  <p className="text-slate-600">To make top-tier software engineering education accessible and to architect sustainable tech careers for our students.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="bg-blue-50 p-3 rounded-xl">
                  <Lightbulb className="text-blue-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h4>
                  <p className="text-slate-600">To be the global gold standard for technical coaching, producing industry leaders who build the future.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-green-50 p-3 rounded-xl">
                  <ShieldCheck className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Our Values</h4>
                  <p className="text-slate-600">Integrity, Continuous Innovation, Mentorship, and a relentless focus on Student Success.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
