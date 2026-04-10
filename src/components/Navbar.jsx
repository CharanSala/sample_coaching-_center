import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-brand-500 p-2 rounded-lg">
            <Code2 className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Sai Academy
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-sm font-medium hover:text-brand-600 transition-colors">Home</a>
          <a href="#programs" className="text-sm font-medium hover:text-brand-600 transition-colors">Programs</a>
          <a href="#features" className="text-sm font-medium hover:text-brand-600 transition-colors">Why Us</a>
          <a href="#contact" className="px-5 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-full shadow-lg hover:bg-brand-500 hover:shadow-brand-500/30 transition-all duration-300 transform hover:-translate-y-0.5">
            Enroll Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-slate-900 hover:text-brand-600">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 flex flex-col py-4 px-4 space-y-4">
          <a href="#home" className="text-sm font-medium hover:text-brand-600">Home</a>
          <a href="#programs" className="text-sm font-medium hover:text-brand-600">Programs</a>
          <a href="#features" className="text-sm font-medium hover:text-brand-600">Why Us</a>
          <a href="#contact" className="w-full text-center px-5 py-3 bg-brand-600 text-white text-sm font-medium rounded-full shadow-lg hover:bg-brand-500 hover:shadow-brand-500/30">
            Enroll Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
