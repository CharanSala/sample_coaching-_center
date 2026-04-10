import React from 'react';
import { Code2, Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-500 p-1.5 rounded-md">
                <Code2 className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                Sai Academy
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Empowering the next generation of software engineers with world-class education, mentorship, and career placement.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Programs</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Full-Stack Development</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">AI & Machine Learning</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Data Science</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Cyber Security</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Cloud & DevOps</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Alumni Network</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Hire From Us</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Refund Policy</a></li>
            </ul>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Sai Academy Institute. All rights reserved.</p>
          <p className="flex items-center gap-1">Crafted with <span className="text-red-500">♥</span> for developers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
