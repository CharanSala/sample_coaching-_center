import React from 'react';
import { ArrowRight, Terminal, Monitor, Code } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
        <div className="w-[600px] h-[600px] rounded-full bg-brand-100/50 blur-3xl" />
      </div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
        <div className="w-[400px] h-[400px] rounded-full bg-blue-100/50 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Main Copy */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-600 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
              </span>
              India's Premier Tech Education
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
              Accelerate Your IT Career with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-blue-800">Sai Academy</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-600 mb-8 leading-relaxed">
              Experience the trademark rigor of Andhra Pradesh coaching. From Full-Stack Engineering to AI, our hands-on training is designed to land you top placements in MNCs across Hyderabad, Bangalore, and beyond.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#programs" className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-brand-600 text-white font-semibold rounded-full shadow-lg hover:bg-brand-500 hover:shadow-brand-500/30 transition-all duration-300 transform hover:-translate-y-1">
                Explore Batches <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#features" className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white text-slate-700 font-semibold rounded-full border border-slate-200 hover:border-brand-500 hover:text-brand-600 transition-colors duration-300">
                Why Sai Academy?
              </a>
            </div>
            
            {/* Stats */}
            <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-extrabold text-slate-900">100%</p>
                <p className="text-sm font-medium text-slate-500">Placement Assistance</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900">20K+</p>
                <p className="text-sm font-medium text-slate-500">Telugu Alumni in IT</p>
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900">150+</p>
                <p className="text-sm font-medium text-slate-500">MNC Partners</p>
              </div>
            </div>
          </div>

          {/* Visual Elements */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl bg-slate-900 shadow-2xl p-6 overflow-hidden border border-brand-500/20">
              <div className="absolute top-0 left-0 w-full h-8 bg-slate-800 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-500"></div>
                <div className="w-3 h-3 rounded-full bg-white"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="mt-6 font-mono text-sm">
                <div className="text-green-400">~/projects/sai_academy $ npm start</div>
                <div className="text-blue-300 mt-2">Loading core computer science fundamentals...</div>
                <div className="text-yellow-300 mt-1">Fetching expert mentors from Hitech City...</div>
                <div className="text-white mt-1">[✓] Success! Ready for Software Engineering Roles.</div>
                
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 flex items-center gap-3 hover:border-brand-500 transition-colors">
                    <Terminal className="text-brand-400 w-8 h-8" />
                    <div>
                      <div className="text-xs text-slate-400">Upcoming</div>
                      <div className="font-semibold text-white">Java Full Stack</div>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 flex items-center gap-3 hover:border-blue-500 transition-colors">
                    <Monitor className="text-blue-400 w-8 h-8" />
                    <div>
                      <div className="text-xs text-slate-400">Upcoming</div>
                      <div className="font-semibold text-white">MERN Stack</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Element */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce" style={{animationDuration: '3s'}}>
              <div className="bg-brand-100 p-3 rounded-lg">
                <Code className="text-brand-600 w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">New Offline Batch</div>
                <div className="text-xs font-medium text-slate-500">Starting in Vizag & Hyd</div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
