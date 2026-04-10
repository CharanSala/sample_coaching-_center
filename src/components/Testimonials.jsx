import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Frontend Engineer at Spotify",
    text: "TechForge completely transformed my career. The mentors helped me bridge the gap between basic tutorials and production-level React architecture. The interview prep was phenomenal.",
    img: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Priya Sharma",
    role: "Data Scientist at Amazon",
    text: "The immersive data science bootcamp was intense but incredibly rewarding. I built a portfolio of models that actually impressed recruiters rather than standard cookie-cutter projects.",
    img: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "David Chen",
    role: "Security Analyst at CrowdStrike",
    text: "Coming from a non-tech background, I never thought I could break into cyber security. The step-by-step curriculum and 24/7 support made it possible. Best investment ever.",
    img: "https://randomuser.me/api/portraits/men/68.jpg"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-brand-600 tracking-wide uppercase mb-3">Student Success</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Don't just take our word for it</h3>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map(star => <Star key={star} fill="currentColor" className="w-6 h-6" />)}
              </div>
              <span className="text-2xl font-bold">4.9/5</span>
            </div>
            <p className="text-slate-600 font-medium">Based on 500+ alumni reviews</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
              <div className="flex text-yellow-400 mb-6">
                {[1,2,3,4,5].map(star => <Star key={star} fill="currentColor" className="w-5 h-5" />)}
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-8 italic">"{testimonial.text}"</p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full ring-2 ring-brand-100" />
                <div>
                  <div className="font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-brand-600 font-medium">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
